# Glossary

## Theming

**Theme stylesheet**
The single CSS file (`tailgrids.css`) a consumer installs. It holds every token for both light and dark mode; dark mode is activated by a dark selector, not by swapping files.
_Avoid_: theme file, default theme, dark theme (as separate files)

**Semantic token**
A named color role (e.g. `primary`, `muted-foreground`, `border`) whose value differs between light and dark mode. Components style themselves only through semantic tokens and the palette.
_Avoid_: component token, variable

**Foreground**
The default color for regular body text on the page background. Not the strongest text color.
_Avoid_: text color, body color

**Title**
The color for higher-hierarchy text (titles, subtitles, headings) — stronger than Foreground.
_Avoid_: heading color, foreground (in the shadcn sense)

**Palette**
The fixed color scales a semantic token draws its values from. Tailgrids uses the Tailwind default palette plus one custom **Brand** scale.
_Avoid_: primitives (overloaded — see Core component)

**Tint**
A translucent version of a semantic color (e.g. a soft primary surface or focus ring). Tints are not tokens; they are the semantic color at a fixed opacity.
_Avoid_: primary-background, accent (as a color variant), neutral variant

**Compatibility stylesheet**
A temporary stylesheet (`tailgrids-v3.0-compat.css`) that maps the previous release's token names onto the current semantic tokens, so not-yet-migrated components keep rendering during an upgrade.
_Avoid_: legacy theme, backup stylesheet

**Token contract**
The set of semantic token names that core components depend on. Renaming or removing one is a breaking change for consumers, regardless of package version.

## Products

**Core component**
A component in the core registry that consumers copy into their project via the CLI (button, input, dialog, …).
_Avoid_: UI primitive (collides with Figma's "Primitives" palette collection)

**Pro block**
A composed section (pricing, hero, footer, AI sidebar, …) from the paid Tailgrids Pro product. Not part of the core registry and not covered by the token contract.
_Avoid_: block tokens in the theme stylesheet

**Registry version**
The release of the **Core components** a project uses (v3.0 or v3.1). It is independent of the CLI's own version, and a project has exactly one.
_Avoid_: component version, CLI version (when meaning the components)

**Legacy CLI**
Any Tailgrids CLI below 1.5. It cannot tell **Registry versions** apart and always installs v3.0 **Core components**.
_Avoid_: old CLI, v1 CLI

**Renamed component**
A v3.0 **Core component** that continues in v3.1 under a different name (Toggle → Switch). Migrating it switches the project to the new name.
_Avoid_: removed component (when the component lives on under a new name)

**Removed component**
A v3.0 **Core component** with no v3.1 successor of the same shape (Modal, Overlay); its uses must be rebuilt with another component (Dialog).
_Avoid_: deprecated component
