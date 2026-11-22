import { createHash } from "node:crypto";
import { ts } from "ts-morph";

const CLOSERS = new Set([
  ts.SyntaxKind.CloseParenToken,
  ts.SyntaxKind.CloseBraceToken,
  ts.SyntaxKind.CloseBracketToken
]);

/**
 * Normalises component source for pristine detection by reducing it to its
 * token stream. Anything a formatter or linter changes without changing the
 * program is insignificant: whitespace, comments, quote style, semicolons,
 * trailing commas, and inline `type` modifiers on import specifiers
 * (`import { type X }` vs `import { X }`). A copy that only differs in those
 * still counts as an unmodified (pristine) copy.
 */
export function normaliseForHash(source: string): string {
  const scanner = ts.createScanner(
    ts.ScriptTarget.Latest,
    /* skipTrivia */ true,
    ts.LanguageVariant.JSX,
    source
  );

  const tokens: { kind: ts.SyntaxKind; text: string }[] = [];
  let inImportBraces = false;
  let sawImport = false;

  for (
    let kind = scanner.scan();
    kind !== ts.SyntaxKind.EndOfFileToken;
    kind = scanner.scan()
  ) {
    if (kind === ts.SyntaxKind.SemicolonToken) {
      sawImport = false;
      continue;
    }

    if (kind === ts.SyntaxKind.ImportKeyword) sawImport = true;
    if (sawImport && kind === ts.SyntaxKind.OpenBraceToken) inImportBraces = true;
    if (inImportBraces && kind === ts.SyntaxKind.CloseBraceToken) {
      inImportBraces = false;
    }

    // `{ type X }` / `, type X` inside an import clause.
    const previous = tokens[tokens.length - 1];
    if (
      inImportBraces &&
      kind === ts.SyntaxKind.TypeKeyword &&
      (previous?.kind === ts.SyntaxKind.OpenBraceToken ||
        previous?.kind === ts.SyntaxKind.CommaToken)
    ) {
      continue;
    }

    // Trailing comma before a closer.
    if (CLOSERS.has(kind) && previous?.kind === ts.SyntaxKind.CommaToken) {
      tokens.pop();
    }

    const text =
      kind === ts.SyntaxKind.StringLiteral ||
      kind === ts.SyntaxKind.NoSubstitutionTemplateLiteral
        ? JSON.stringify(scanner.getTokenValue())
        : scanner.getTokenText();
    tokens.push({ kind, text });
  }

  return tokens.map(token => token.text).join(" ");
}

export function sha256(source: string): string {
  return createHash("sha256").update(source, "utf8").digest("hex");
}

export function hashNormalised(source: string): string {
  return sha256(normaliseForHash(source));
}
