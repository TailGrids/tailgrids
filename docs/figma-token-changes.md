# Figma token changes in v3.1

For designers cleaning up the Figma file "TailGrids v3 Variable Compress". The code's token names are canonical: rename or alias the Figma variables to match them. Source: [the token refactor spec](specs/v3.1-token-refactor.md) and the comments in the theme stylesheet (`apps/docs/content/get-started/themes/tailgrids.css`).

The theme stylesheet keeps about 31 semantic tokens, taken from the "New Variable" collection (Light and Dark modes). Figma's `Error` is `destructive` in code.

## Figma variables that were dropped

These are not semantic tokens in code. Remove them from Figma, or keep them as Figma-only helpers.

| Figma variable | What code does instead |
|---|---|
| Per-variant `Background`, `Accent` and `Neutral` variants | Tints of the semantic color at Figma's exact opacities per mode, e.g. `bg-primary/10 dark:bg-primary/15`, `bg-primary/70` |
| `Input Bg` | The `input` token at reduced opacity in dark mode (`dark:bg-input/30`) |
| `Border-Secondary` | `border`, or an opacity modifier on it |
| `popover-border` | `border` |
| `Disable` and `Disable-foreground` | shadcn disabled styling: `disabled:opacity-50` |
| Brand scale (Primitives) | Not exposed. Brand values are inlined into `primary` and `ring` |
| Component tokens (button, badge, alert, input, tab, checkbox, tooltip, modal, …) | Removed. Components use semantic tokens, tints and the Tailwind palette |
| Badge colors | Tailwind palette classes directly in the component |
| Sidebar and chart variables | Not in the theme stylesheet. They ship on their docs pages and `tailgrids add` writes them into the project stylesheet |

`input` is one token: the input border color, and in dark mode also the input background at reduced opacity. Its dark value is white at 15%, so the dark border is translucent white rather than Figma's gray-700; the derived background (about 5% white) matches Figma.

Focus rings are utilities, not tokens: `ring-4` with `ring-ring/20`, `ring-destructive/20` or `ring-success/20`; neutral controls use `ring-border`.

## Figma values that differ from Tailwind defaults

Everything else (spacing, radius, type scale, palette) is the Tailwind default. These values follow Figma instead, and are the only Tailwind overrides in the theme stylesheet.

| Theme variable | Figma source | Value |
|---|---|---|
| `--font-sans` | Typography | `"DM Sans", sans-serif` (Tailwind: the system UI font stack) |
| `--shadow-xs` | Effect style `Shadows/shadow-xs` | `0 1px 2px 0 rgb(16 24 40 / 0.05)` |
| `--shadow-sm` | `Shadows/shadow-sm` | `0 1px 2px 0 rgb(16 24 40 / 0.06), 0 1px 3px 0 rgb(16 24 40 / 0.1)` |
| `--shadow-md` | `Shadows/shadow-md` | `0 2px 4px -2px rgb(16 24 40 / 0.06), 0 4px 8px -2px rgb(16 24 40 / 0.1)` |
| `--shadow-lg` | `Shadows/shadow-lg` | `0 4px 6px -2px rgb(16 24 40 / 0.03), 0 12px 16px -4px rgb(16 24 40 / 0.08)` |
| `--shadow-xl` | `Shadows/shadow-xl` | `0 8px 8px -4px rgb(16 24 40 / 0.03), 0 20px 24px -4px rgb(16 24 40 / 0.08)` |
| `--shadow-2xl` | `Shadows/shadow-2xl` | `0 24px 48px -12px rgb(16 24 40 / 0.18)` |
| `--shadow-3xl` | `Shadows/shadow-3xl` (Tailwind has no `3xl`) | `0 32px 64px -12px rgb(16 24 40 / 0.14)` |
| `--blur-md` | `Background Blurs/*` | 16px (Tailwind: 12px) |
| `--blur-lg` | `Background Blurs/*` | 24px (Tailwind: 16px) |
| `--blur-xl` | `Background Blurs/*` | 40px (Tailwind: 24px) |

The `sm` blur (8px) already matches Tailwind.

## Things to know when aligning names

- Figma's `Foreground` (`#646973`) is not a Tailwind palette color and is very close to `muted-foreground` (gray-500). Both stay as distinct tokens: `foreground` is body text, `title` is headings and other strong text.
- `-foreground` always means text or an icon on a solid fill of that color. Text on a tinted surface uses the main color (e.g. `text-destructive` on `bg-destructive/10`).
