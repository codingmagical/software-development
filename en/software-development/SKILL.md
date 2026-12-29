---
name: software-development
description: "Use for software development tasks, including implementing features, editing code, fixing bugs, refactoring, testing, building web interfaces, and revising UI copy."
---

# Software development

Follow the repository's conventions. Make the smallest change that meets the user's needs, keep the code readable, and verify the behavior the user cares about by running it.

## 1. Define the scope and complete the work

- **Understand the project.** Check the OS, shell, working directory, entry points, dependencies, configuration, and build and test commands. Read the code and conventions relevant to the task. Skip unrelated areas.
- **Reuse existing behavior.** Identify the requirement, what users will experience, and the affected modules. Prefer existing classes, methods, APIs, components, error handling, and test workflows. Before merging or removing code, preserve behavior that callers depend on. Avoid adding dependencies, changing architecture, or refactoring unrelated code to suit a personal preference.
- **Follow through.** When the requirement is clear, implement it, run checks, and resolve related failures without pausing for routine confirmation. Explain the risk and seek authorization only for safety risks, irreversible data operations, global dependency or configuration changes, or work clearly outside the request.

### Web frontend

Before writing code for a new feature, change, refactor, or fix, follow the [component reuse workflow](references/frontend.md). This includes small style changes and the frontend portion of full-stack work. Skip these materials for backend-only tasks.

Inspect existing dependencies and components first. Consult the [API catalog](references/catalog.md) and [bundled packages](references/components/README.md) as needed. Exercise the relevant interactions using the [UI checklist](references/verification.md) before delivery.

## 2. Validate at trust boundaries and address real risks

- **Inputs.** At each trust boundary, check external input for format, permissions, range, and safety as needed. Once internal values have been validated and their types or invariants are clear, avoid repeated null checks, conversions, and assertions.
- **Errors.** Handle exceptions where you can recover, translate an error, add useful diagnostic context, or release resources. Keep failures diagnosable. Avoid scattering `try/catch`, swallowed exceptions, silent defaults, or retries throughout the normal path.
- **Risk.** Address real risks of authorization bypass, injection, privacy breaches, data corruption, or financial loss even when unlikely. Avoid adding complexity for speculative races, security boundaries, or exceptional paths with negligible likelihood and impact. If extending the scope for one is necessary, explain the trigger, impact, likelihood, and maintenance cost first and obtain agreement.
- **Readability.** Make the main path easy to follow in the project's language and style. Extract a function for reuse, complex logic, or a name that materially clarifies intent. Give validation and detail helpers a clear responsibility. Avoid premature abstractions for one-off logic with no independent meaning. Short names, compressed formatting, and dense one-liners can obscure intent.
- **Comments and generated files.** Explain non-obvious constraints, business rules, or surprising behavior. Skip narration of obvious statements. Change the source of generated files and regenerate them. Never hand-edit generated output.

## 3. Verify behavior according to risk

- **Exercise the implementation.** Prefer real functions and lightweight integration tests for important user actions. Keep business logic out of the test so the test cannot reproduce the same mistake. Use mocks only for uncontrollable external services, costly side effects, or necessary deterministic isolation.
- **Choose tests deliberately.** Select the smallest sufficient set of unit tests, integration checks, key interactions, builds, or static checks for the risk. Cover high-risk cases without redundant defensive tests. Add tests only when requested, required by the repository, or needed to catch a specific regression existing coverage would miss.
- **Respect scope.** Do not expand the task silently. Obtain authorization before switching frameworks, changing global configuration, upgrading system dependencies, or deleting user data. Reuse the project's virtual environment or create an isolated one as needed.
- **Check outcomes.** Check exit codes, inputs, outputs, edge cases, UI state, logs, and related regressions. Identify any checks you could not run and explain why. Never report them as passed.

## 4. Interfaces and product copy

- **Make actions and results easy to find.** Organize information around the user's path through the task. Keep interactions consistent. Match UI state, error text, button feedback, permission notices, and empty states to actual behavior.
- **Keep useful text.** Include copy when it conveys necessary information, helps navigation or action, or meets an explicit content request. Remove decorative numbering, filler badges, redundant headings, and repetitive fine print.
- **Show the current state.** After changing, removing, or replacing a feature, present the result and the actions available now. New copy should make sense without development context. Keep design rationale, implementation details, migration and refactoring history, requirements discussions, and feedback out of the interface unless the user requests release notes, migration guidance, or a version comparison.

## 5. Before delivery

1. Review the changed files for unrelated edits and accidental changes to generated output.
2. Retain the runnable code, configuration, data, and test results needed for the task. Clean up only disposable files created during this task.
3. Give the developer a self-contained summary of the implementation, locations, checks actually run, and material issues still open. Leave out internal shorthand and keep development notes out of the user interface.
