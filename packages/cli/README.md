# Tailgrids CLI

The Tailgrids CLI is a command-line tool that helps you manage Tailgrids components in your React projects.

## Commands

### `init`

The `init` command initializes Tailgrids in your project.

```bash
npx @tailgrids/cli init
```

This will prompt you to:

- Configure an import alias for your project.

The `init` command will create the following files:

- `tailgrids.config.json`: Configuration file for the Tailgrids CLI.
- `tailgrids.css`: The base styles for Tailgrids components.
- A `cn` utility file for merging Tailwind CSS classes.

It will also install the required dependencies (`clsx` and `tailwind-merge`).

### `migrate`

The `migrate` command upgrades a v3 project to v3.1: Core component copies, token classes, props at call sites and the theme.

```bash
npx @tailgrids/cli@latest migrate [dir]
```

It is a guided flow: confirm, scan and plan, questions (replace the theme, add the compatibility stylesheet, optionally hand off to a coding agent), final confirm, then the steps, a summary and a `tailgrids-migrate-report.md` file. Unedited components are replaced, Toggle becomes Switch, Modal and Overlay are reported (use Dialog), and your own project tokens are left unchanged. Changed stylesheets get a `.bak` backup. The generated `tailgrids-v3.0-compat.css` is temporary.

| Flag | Effect |
| --- | --- |
| `--dry-run` | Show the plan; write nothing |
| `-y, --yes` | Accept the confirmations and recommended answers |
| `--css` / `--no-css` | Replace the theme stylesheet, or not |
| `--compat` / `--no-compat` | Add the compatibility stylesheet, or not |
| `--agent <name>` / `--no-agent` | Hand off to `claude`, `codex`, `gemini` or `cursor-agent`, or skip |
| `--verbose` | Print every attention item and the full diff |

See the [migration guide](https://tailgrids.com/docs/get-started/migration-guide) for details.

### `add`

The `add` command adds Tailgrids components to your project. It copies the component files to your project's `components/tailgrids/core` directory and adds the required dependencies.

#### Usage

To add one or more components to your project, run the `add` command followed by the component IDs. You can find the component IDs in the [Tailgrids documentation](https://tailgrids.com/docs).

```bash
npx @tailgrids/cli add <component-id-1> <component-id-2> ...
```

For example, to add the `button` and `dialog` components, run the following command:

```bash
npx @tailgrids/cli add button dialog
```

This will create the following files in your project:

```
components/
└── tailgrids/
    ├── button.tsx
    └── dialog.tsx
```

When a component would replace one or more existing files, the CLI lists those
files and asks for confirmation once for that component. This also applies to
components added automatically as dependencies. Declining the prompt leaves the
existing files unchanged and skips that component's package dependencies.

The CLI detects the package manager used by the current project and installs
component dependencies with npm, pnpm, Yarn, or Bun as appropriate.

## License

This project is licensed under the MIT License. See the [LICENSE.md](LICENSE.md) file for details.

<!-- Maintainers: set TAILGRIDS_REGISTRY_V3_1 to an http(s) URL or an absolute folder to make the CLI read v3.1 components from there instead of GitHub (testing only; not in --help; v3.0 ignores it). -->
