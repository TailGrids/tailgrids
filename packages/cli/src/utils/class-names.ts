/**
 * Splits a Tailwind class into its variant chain and the utility, on the `:`
 * separators outside `[...]` (arbitrary variants/values): `hover:data-[x:y]:bg-a`
 * becomes `{ chain: "hover:data-[x:y]", base: "bg-a" }`.
 */
export function splitVariants(className: string): {
  chain: string;
  base: string;
} {
  const parts: string[] = [];
  let current = "";
  let depth = 0;

  for (const char of className) {
    if (char === "[") depth += 1;
    else if (char === "]") depth = Math.max(0, depth - 1);

    if (char === ":" && depth === 0) {
      parts.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  parts.push(current);

  const base = parts.pop() ?? "";
  return { chain: parts.join(":"), base };
}
