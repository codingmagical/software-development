# software-development

**English** · [简体中文](README.zh-CN.md)

A Codex skill for implementing features, fixing bugs, refactoring, and testing in an existing codebase. It guides Codex to preserve behavior that callers depend on, reuse project components, and check the result against real user actions.

## Try it

```text
$software-development When a report crosses a month boundary, the CSV
export drops the last day. Reproduce the bug, fix it, and check the same
date range again. Preserve the existing columns and file format.
```

Expect a summary of the affected files, the change, what was verified, and any limits. For this example, check the dates in the exported rows and the column order. A successful build alone cannot establish that the last day is present.

## Install

[English skill](en/software-development/SKILL.md) · [中文技能](zh-CN/software-development/SKILL.md) · [Codex skills guide](https://learn.chatgpt.com/docs/build-skills)

Both editions use the same invocation name. Choose **one**. To install English, send this request to Codex.

```text
$skill-installer Install the skill at https://github.com/codingmagical/software-development/tree/main/en/software-development
```

For manual installation, copy the complete `en/software-development/` or `zh-CN/software-development/` directory into your user skills directory, such as `~/.agents/skills/`, or into `.agents/skills/` in a project. If your account already uses `~/.codex/skills/`, keep that location. Start a new session and select `$software-development`.

**Upgrading from the former single-language layout?** Keep the checkout outside the skills directory. Back up local edits, then replace your installed copy with one complete edition. The repository root now holds both languages. Future updates should use the same language subdirectory.

## What to ask for

| Task | Example request | Evidence to inspect |
| --- | --- | --- |
| Feature | Add date filtering and volume sorting to the station list. Reuse existing controls. | Clear the range, sort 8, 32, and 127, and check keyboard and mobile interactions. |
| Refactor | Consolidate duplicate import validation while preserving each caller's error messages. | Exercise both callers with valid and invalid files. |
| UI fix | Keep a date popover visible near the bottom of the screen. | Scroll, resize, press Escape, and verify focus returns. |

## Explore the skill

- [Development rules](en/software-development/SKILL.md) cover change scope, error handling, tests, and product copy.
- [Frontend workflow](en/software-development/references/frontend.md) starts with the consuming package and existing wrappers. Backend-only work skips the UI materials.
- [Component catalog](en/software-development/references/catalog.md) links to official APIs and [10 React TypeScript examples](en/software-development/references/examples/). For other frameworks, choose compatible components from the project's ecosystem.
- [UI checks](en/software-development/references/verification.md) cover keyboard, touch, focus, failure, and cancellation.

## Inspect a project

From `en/software-development/`, run the [read-only Node.js inspector](en/software-development/scripts/inspect.mjs) with a source file or package directory.

```sh
node scripts/inspect.mjs /path/to/app/src/Reports.tsx
```

The JSON report distinguishes target and ancestor manifests, installed versions, workspace markers, matching imports, and likely wrappers. Check `limits` before drawing conclusions. The script makes no network requests, installs nothing, and does not execute application code.

## Verify bundled examples

Each edition contains 11 primary npm packages and 58 supporting packages for Windows x64. Installing the skill leaves application dependencies untouched. From `en/software-development/`, verify the archive checksums with Node.js.

```sh
node references/components/offline/prepare.mjs
```

Follow the [offline test instructions](en/software-development/references/components/README.md#run-the-examples) to build in an isolated directory and exercise the examples with Playwright and Chrome. These tests use synthetic data and an emulated mobile viewport. Check real devices, native autofill, and production services separately.

Third-party packages retain their respective licenses.
