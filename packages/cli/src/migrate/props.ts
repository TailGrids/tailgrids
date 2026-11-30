import {
  type JsxAttribute,
  type JsxOpeningElement,
  type JsxSelfClosingElement,
  Node,
  type ObjectLiteralExpression,
  type PropertyAssignment,
  type ShorthandPropertyAssignment,
  SyntaxKind
} from "ts-morph";
import type { Condition, PropOp, PropRule } from "./mapping.ts";

export type IssueSink = (message: string, line: number) => void;

type JsxTarget = JsxOpeningElement | JsxSelfClosingElement;
type PropertyTarget = PropertyAssignment | ShorthandPropertyAssignment;

type StaticValue =
  | { type: "string"; value: string }
  | { type: "boolean"; value: boolean }
  | { type: "dynamic" };

interface PropEntry {
  name: string;
  node: JsxAttribute | PropertyTarget;
}

const DYNAMIC: StaticValue = { type: "dynamic" };

function staticFromInitializerText(node: {
  getKind(): SyntaxKind;
  getText(): string;
  getLiteralValue?(): string;
}): StaticValue {
  const kind = node.getKind();
  if (kind === SyntaxKind.StringLiteral) {
    return {
      type: "string",
      value: node.getLiteralValue ? node.getLiteralValue() : node.getText().slice(1, -1)
    };
  }
  if (kind === SyntaxKind.TrueKeyword) return { type: "boolean", value: true };
  if (kind === SyntaxKind.FalseKeyword) return { type: "boolean", value: false };
  return DYNAMIC;
}

function jsxStatic(attr: JsxAttribute): StaticValue {
  const initializer = attr.getInitializer();
  if (!initializer) return { type: "boolean", value: true };

  if (initializer.getKind() === SyntaxKind.StringLiteral) {
    return staticFromInitializerText(initializer);
  }

  if (Node.isJsxExpression(initializer)) {
    const expression = initializer.getExpression();
    if (expression) return staticFromInitializerText(expression);
  }

  return DYNAMIC;
}

function propertyStatic(prop: PropertyTarget): StaticValue {
  if (prop.getKind() === SyntaxKind.ShorthandPropertyAssignment) {
    // `{ variant }` cannot be evaluated statically.
    return DYNAMIC;
  }
  return staticFromInitializerText(prop.getInitializerOrThrow());
}

function collectJsx(element: JsxTarget): Map<string, PropEntry> {
  const entries = new Map<string, PropEntry>();
  for (const attribute of element.getAttributes()) {
    if (attribute.getKind() !== SyntaxKind.JsxAttribute) continue;
    const attr = attribute as JsxAttribute;
    entries.set(attr.getNameNode().getText(), {
      name: attr.getNameNode().getText(),
      node: attr
    });
  }
  return entries;
}

function collectObject(object: ObjectLiteralExpression): Map<string, PropEntry> {
  const entries = new Map<string, PropEntry>();
  for (const prop of object.getProperties()) {
    const kind = prop.getKind();
    if (kind === SyntaxKind.PropertyAssignment) {
      const assignment = prop as PropertyAssignment;
      entries.set(assignment.getName(), {
        name: assignment.getName(),
        node: assignment
      });
    } else if (kind === SyntaxKind.ShorthandPropertyAssignment) {
      const shorthand = prop as ShorthandPropertyAssignment;
      entries.set(shorthand.getName(), {
        name: shorthand.getName(),
        node: shorthand
      });
    }
  }
  return entries;
}

function condAllows(condition: Condition, value: StaticValue): boolean {
  const allowed = Array.isArray(condition) ? condition : [condition];
  return allowed.some((candidate) => {
    if (typeof candidate === "boolean") {
      return value.type === "boolean" && value.value === candidate;
    }
    return value.type === "string" && value.value === candidate;
  });
}

function referencedProps(rules: PropRule[]): string[] {
  const names: string[] = [];
  const add = (name: string) => {
    if (!names.includes(name)) names.push(name);
  };

  for (const rule of rules) {
    for (const prop of Object.keys(rule.when ?? {})) add(prop);
    for (const op of rule.do ?? []) {
      if ("rename" in op) add(op.rename.from);
      else if ("set" in op) Object.keys(op.set).forEach(add);
      else if ("remove" in op) op.remove.forEach(add);
      else if ("map" in op) add(op.map.prop);
      else if ("toChildren" in op) add(op.toChildren);
    }
  }
  return names;
}

function lineOf(node: { getStartLineNumber(): number }): number {
  return node.getStartLineNumber();
}

export function applyPropRulesToElement(
  element: JsxTarget,
  rules: PropRule[],
  sink: IssueSink
): void {
  const reportedDynamic = new Set<string>();
  const firstDynamicLine = new Map<string, number>();
  const referenced = referencedProps(rules);
  const toChildren: string[] = [];

  if (referenced.length > 0) {
    for (const spread of element.getAttributes()) {
      if (spread.getKind() !== SyntaxKind.JsxSpreadAttribute) continue;
      const props = referenced.map((prop) => `\`${prop}\``).join("/");
      sink(`spread props: cannot verify ${props} in spread`, lineOf(spread));
      break;
    }
  }

  const dynamic = (prop: string, line: number) => {
    if (reportedDynamic.has(prop)) return;
    reportedDynamic.add(prop);
    firstDynamicLine.set(prop, line);
    sink(
      `dynamic value for \`${prop}\` cannot be migrated automatically`,
      line
    );
  };

  for (const rule of rules) {
    let entries = collectJsx(element);
    let skip = false;

    for (const [prop, condition] of Object.entries(rule.when ?? {})) {
      const entry = entries.get(prop);
      if (condition === "$absent") {
        if (entry) {
          skip = true;
          break;
        }
        continue;
      }
      if (condition === "$present") {
        if (!entry) {
          skip = true;
          break;
        }
        continue;
      }

      if (!entry) {
        skip = true;
        break;
      }

      const value = jsxStatic(entry.node as JsxAttribute);
      if (value.type === "dynamic") {
        dynamic(prop, lineOf(entry.node));
        skip = true;
        break;
      }
      if (!condAllows(condition, value)) {
        skip = true;
        break;
      }
    }

    if (skip) continue;

    for (const op of rule.do ?? []) {
      if ("toChildren" in op) {
        if (!toChildren.includes(op.toChildren)) toChildren.push(op.toChildren);
        continue;
      }
      entries = collectJsx(element);
      applyJsxOp(element, entries, op, rule, sink, dynamic);
    }
  }

  // Replaces the element node, so it runs once every other rule is done.
  if (toChildren.length > 0) moveToChildren(element, toChildren, sink);
}

/**
 * Moves the first present prop in `props` into the children of a
 * self-closing element (`<Toggle label="Wi-Fi" />` → `<Toggle>Wi-Fi</Toggle>`).
 * An element that already has children is reported instead.
 */
function moveToChildren(
  element: JsxTarget,
  props: string[],
  sink: IssueSink
): void {
  const entries = collectJsx(element);
  const prop = props.find((name) => entries.has(name));
  if (prop === undefined) return;
  const attr = entries.get(prop)!.node as JsxAttribute;
  const initializer = attr.getInitializer();

  if (!Node.isJsxSelfClosingElement(element) || !initializer) {
    sink(`\`${prop}\` is now passed as children: move it by hand`, lineOf(attr));
    return;
  }

  let child: string;
  if (Node.isStringLiteral(initializer)) {
    const value = initializer.getLiteralValue();
    child =
      /[{}<>&]/.test(value) || value !== value.trim() || value === ""
        ? `{${JSON.stringify(value)}}`
        : value;
  } else {
    child = initializer.getText();
  }

  attr.remove();
  const tag = element.getTagNameNode().getText();
  const opening = element.getText().replace(/\s*\/>$/, ">");
  element.replaceWithText(`${opening}${child}</${tag}>`);
}

export function applyPropRulesToObject(
  object: ObjectLiteralExpression,
  rules: PropRule[],
  sink: IssueSink
): void {
  const reportedDynamic = new Set<string>();

  const dynamic = (prop: string, line: number) => {
    if (reportedDynamic.has(prop)) return;
    reportedDynamic.add(prop);
    sink(
      `dynamic value for \`${prop}\` cannot be migrated automatically`,
      line
    );
  };

  for (const rule of rules) {
    let entries = collectObject(object);
    let skip = false;

    for (const [prop, condition] of Object.entries(rule.when ?? {})) {
      const entry = entries.get(prop);
      if (condition === "$absent") {
        if (entry) {
          skip = true;
          break;
        }
        continue;
      }
      if (condition === "$present") {
        if (!entry) {
          skip = true;
          break;
        }
        continue;
      }

      if (!entry) {
        skip = true;
        break;
      }

      const value = propertyStatic(entry.node as PropertyTarget);
      if (value.type === "dynamic") {
        dynamic(prop, lineOf(entry.node));
        skip = true;
        break;
      }
      if (!condAllows(condition, value)) {
        skip = true;
        break;
      }
    }

    if (skip) continue;

    for (const op of rule.do ?? []) {
      entries = collectObject(object);
      applyPropertyOp(object, entries, op, rule, sink, dynamic);
    }
  }
}

function applyJsxOp(
  element: JsxTarget,
  entries: Map<string, PropEntry>,
  op: PropOp,
  rule: PropRule,
  sink: IssueSink,
  dynamic: (prop: string, line: number) => void
): void {
  if ("remove" in op) {
    for (const name of op.remove) {
      const entry = entries.get(name);
      if (entry) (entry.node as JsxAttribute).remove();
    }
    return;
  }

  if ("rename" in op) {
    const entry = entries.get(op.rename.from);
    if (entry) (entry.node as JsxAttribute).setName(op.rename.to);
    return;
  }

  if ("set" in op) {
    for (const [name, value] of Object.entries(op.set)) {
      setJsxValue(element, entries, name, value);
    }
    return;
  }

  if ("map" in op) {
    const entry = entries.get(op.map.prop);
    if (!entry) return;
    const value = jsxStatic(entry.node as JsxAttribute);
    if (value.type === "dynamic") {
      dynamic(op.map.prop, lineOf(entry.node));
      return;
    }
    if (value.type !== "string") return;
    const mapped = op.map.values[value.value];
    if (mapped !== undefined) {
      entry.node.setInitializer(literal(entry.node, mapped, "jsx"));
    }
    return;
  }

  if ("report" in op) {
    const firstProp = Object.keys(rule.when ?? {})[0];
    const entry = firstProp ? entries.get(firstProp) : undefined;
    sink(op.report, lineOf(entry?.node ?? element));
  }
}

/**
 * Writes a string literal in the quote style the file already uses, so a
 * single-quote (Prettier `singleQuote` / `jsxSingleQuote`) codebase stays
 * consistent. JSX attributes and JS strings are detected separately, as the
 * two Prettier options are independent.
 */
function literal(node: Node, value: string, context: "jsx" | "js"): string {
  const sourceFile = node.getSourceFile();
  const sample =
    context === "jsx"
      ? sourceFile
          .getDescendantsOfKind(SyntaxKind.JsxAttribute)
          .map(attribute => attribute.getInitializer())
          .find(init => init?.getKind() === SyntaxKind.StringLiteral)
      : sourceFile.getDescendantsOfKind(SyntaxKind.StringLiteral)[0];
  const quote = sample?.getText().startsWith("'") ? "'" : '"';
  const escaped = value.replace(/\\/g, "\\\\").split(quote).join(`\\${quote}`);
  return `${quote}${escaped}${quote}`;
}

function setJsxValue(
  element: JsxTarget,
  entries: Map<string, PropEntry>,
  name: string,
  value: string | boolean
): void {
  const entry = entries.get(name);
  if (entry) {
    const attr = entry.node as JsxAttribute;
    if (typeof value === "string") {
      attr.setInitializer(literal(attr, value, "jsx"));
    } else if (value) {
      attr.removeInitializer();
    } else {
      attr.setInitializer("{false}");
    }
    return;
  }

  if (typeof value === "string") {
    element.addAttribute({ name, initializer: literal(element, value, "jsx") });
  } else if (value) {
    element.addAttribute({ name });
  } else {
    element.addAttribute({ name, initializer: "{false}" });
  }
}

function applyPropertyOp(
  object: ObjectLiteralExpression,
  entries: Map<string, PropEntry>,
  op: PropOp,
  rule: PropRule,
  sink: IssueSink,
  dynamic: (prop: string, line: number) => void
): void {
  if ("remove" in op) {
    for (const name of op.remove) {
      const entry = entries.get(name);
      if (entry) entry.node.remove();
    }
    return;
  }

  if ("rename" in op) {
    const entry = entries.get(op.rename.from);
    if (entry) {
      if (entry.node.getKind() === SyntaxKind.ShorthandPropertyAssignment) {
        entry.node.replaceWithText(`${op.rename.to}`);
      } else {
        (entry.node as PropertyAssignment)
          .getNameNode()
          .replaceWithText(op.rename.to);
      }
    }
    return;
  }

  if ("set" in op) {
    for (const [name, value] of Object.entries(op.set)) {
      setPropertyValue(object, entries, name, value);
    }
    return;
  }

  if ("map" in op) {
    const entry = entries.get(op.map.prop);
    if (!entry) return;
    const value = propertyStatic(entry.node as PropertyTarget);
    if (value.type === "dynamic") {
      dynamic(op.map.prop, lineOf(entry.node));
      return;
    }
    if (value.type !== "string") return;
    const mapped = op.map.values[value.value];
    if (mapped === undefined) return;
    if (entry.node.getKind() === SyntaxKind.ShorthandPropertyAssignment) {
      entry.node.replaceWithText(
        `${op.map.prop}: ${literal(entry.node, mapped, "js")}`
      );
    } else {
      (entry.node as PropertyAssignment).setInitializer(
        literal(entry.node, mapped, "js")
      );
    }
    return;
  }

  if ("report" in op) {
    const firstProp = Object.keys(rule.when ?? {})[0];
    const entry = firstProp ? entries.get(firstProp) : undefined;
    sink(op.report, lineOf(entry?.node ?? object));
  }
}

function setPropertyValue(
  object: ObjectLiteralExpression,
  entries: Map<string, PropEntry>,
  name: string,
  value: string | boolean
): void {
  const initializer =
    typeof value === "string"
      ? literal(object, value, "js")
      : value
        ? "true"
        : "false";

  const entry = entries.get(name);
  if (!entry) {
    object.addPropertyAssignment({ name, initializer });
    return;
  }

  if (entry.node.getKind() === SyntaxKind.ShorthandPropertyAssignment) {
    entry.node.replaceWithText(`${name}: ${initializer}`);
    return;
  }

  (entry.node as PropertyAssignment).setInitializer(initializer);
}
