# Reuse frontend components

Start with the page and user action. Keep the project's framework, design system, and conventions.

## Inspect what already exists

Identify how users enter, finish, and cancel the interaction and what gets persisted. Find the consuming package and its package manager. Run the [read-only inspector](../scripts/inspect.mjs) with absolute paths to the skill and either a source file or an application directory.

```sh
node "<skill-directory>/scripts/inspect.mjs" "<page-or-app-path>"
```

- Inspect target and ancestor entries in `manifests`. Distinguish declared ranges, resolved versions, aliases, development dependencies, and peers. Use `markers` for workspace and lockfile clues, then follow `imports` and `paths` to wrappers, examples, and theme entry points.
- Read a nearby page and its shared components. Follow aliases, re-exports, and workspace packages. Check theme, routing, forms, localization, server rendering, and test conventions. Look for existing providers, toasters, shortcut registrations, and portal containers.
- The script limits scans and relies on filenames and import patterns. It runs no repository code, installs nothing, and makes no network requests. It cannot resolve every lockfile, dynamic import, or Yarn PnP setup. If Node is unavailable, results are empty, lockfiles conflict, or the report lists limits, inspect manifests, locks, local components, and representative pages directly. Trace dependency chains with the package manager as needed.

Then look up relevant [bundled packages](components/README.md) by name and version in the [manifest](components/packages.json). Prefer the version resolved by the application. See [offline use and version differences](catalog.md#bundled-packages).

## Choose by the missing capability

1. Reuse existing components. Semantic HTML may already cover a static table or a single file picker.
2. Prefer established implementations for focus, keyboard navigation, gestures, positioning, sorting, and date ranges. Keep validation, permissions, and business state in the application.
3. Add the smallest compatible dependency only for a real gap. Compare framework support, accessibility, SSR, styling, bundle size, and maintenance. Honor explicit choices after checking compatibility. Explain actual conflicts. Outside React, prefer the current ecosystem.
4. Before coding, use the [catalog](catalog.md) to check official documentation, release tags, and installed types for the exact version. Choose an example that matches it. Offline, use the package README, types, or source and identify anything unconfirmed.

Summarize the choice, gap, and version evidence in one sentence in the work record or delivery summary. Simple edits need no separate report.

## Integrate and verify

- Adapt only the relevant TSX example. Use the project's wrappers, established shortcuts, error feedback, and tokens for color, typography, spacing, radius, layering, focus, and motion. Follow the [UI checklist](verification.md).
- Run affected type checks, builds, or existing tests. Open the page and try the main path, cancellation or failure, and component boundaries with a desktop keyboard and narrow touch viewport. Inspect the rendering and console, fix problems, and retest. For advice-only requests, leave the project unchanged.
- Report what you reused or added, checks performed, observed results, and remaining gaps. Distinguish builds, browser emulation, and physical device tests.
