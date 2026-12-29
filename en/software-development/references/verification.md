# UI integration and acceptance checks

## Match the surrounding page

Inspect a nearby screen, CSS variables, theme provider, Tailwind settings, and component variants. Map [example styles](examples/theme.css) to local tokens. Replace `.reuse-demo` with the actual feature scope.

| Area | What to check |
| --- | --- |
| Color | Map background, surface, text, border, accent, selection, danger, and focus. Bind `--surface`, `--ink`, `--line`, `--accent`, and `--highlight` to the theme. Distinguish hover, selected, disabled, and error states with text or markers too. |
| Type and density | Inherit fonts, size, and line height. Preserve signs, units, and precision. Use tabular numbers where helpful. Map `--space` and `--radius` to the local scale. Test translated labels, long strings, and narrow containers. |
| Overlays and focus | Map `--popover-layer` to the overlay stack. Portals under body can lose a local theme. Use the themed container. Avoid site-wide z-index changes. Keep keyboard focus visible and restore it on close. |
| Motion | Align `--fast` and easing with the project. Give one layer ownership of transitions so animation and positioning do not overwrite the same transform. Use library motion controls and test `prefers-reduced-motion: reduce`. |
| Scope | Load required library CSS first. Customize via themes, variables, slots, or class names. Avoid global overrides. Check light and dark modes, loading, disabled states, and remounts. |

## Exercise the actual route

Use existing tests, fixtures, test accounts, or synthetic data. Never submit real verification codes or upload private files. Without an end-to-end harness, use an available browser. Record the viewport, actions, expectations, and observations. Mark untested behavior explicitly.

1. Complete the desktop flow by keyboard. Test Tab, Shift+Tab, visible focus, Enter or Space, documented arrows, and Escape. Modal focus stays inside. Nonmodal overlays allow exit. Navigate away and back, checking duplicate handlers, requests, and stale overlays.
2. Repeat at a narrow touch viewport such as 360×800 and on both sides of the relevant breakpoint. Open, finish, and cancel without a keyboard. Check screen edges, nested scroll, keyboard occlusion, touch targets, overflow, zoom, and motion. Tables may scroll locally. The page should fit. Desktop emulation cannot establish real soft keyboard, autofill, or screen reader behavior.
3. Test success and at least one meaningful failure, cancellation, or limit for each affected interaction. Check state, callback counts, and submission results. Inspect screenshots and console output. Run applicable type, build, unit, and integration checks. For SSR, include hydration and route changes.

| Component | Actions and observable results |
| --- | --- |
| cmdk | Ctrl/Cmd+K and tap focus search. Try IME composition, no hits, arrows, and Enter. Execute once. Escape restores focus. |
| Sonner | Slow requests, repeated clicks, success then failure. Check progress, button recovery, one submission, persistent error context, dismissal, and timeout with concurrent tasks. |
| Floating UI | Open near each edge, scroll, and zoom. Keep the panel visible and anchored. Test outside click, Escape, and keyboard access to hints. |
| NumberFlow | Try zero, negatives, carry, missing data, and rapid changes. Check final value, units, and accessible output. Reduced motion must not block a state update. |
| Embla | Check zero, one, many, and removed slides. Test horizontal swipe, vertical page scroll, keyboard, and limits. Hidden items should not take focus. Paused autoplay should stay paused. |
| TanStack Table | Sort 8, 32, and 127 numerically. Filter on the last page. Verify stable row identity across column changes and pages. Check server requests and stale responses. |
| dnd kit | Pick up, move, cancel, then commit. Revert on cancel and move once on drop. Test touch, move buttons, list scroll, cross-group moves, missing target, and rejected saves. Preserve every item exactly once. |
| React Dropzone | Mix valid and invalid files, exceed size and count limits, cancel, and reselect. Explain rejections. Test drag and keyboard. Open the chooser once and distinguish selection from upload. |
| DayPicker | Try disabled dates, partial ranges, month boundaries, clearing, and arrows. Block incomplete submissions. Check local midnight, time zones, and business-day limits. |
| Input OTP | Use synthetic leading zeros, separators, invalid characters, delete, backspace, and retries. Check visible focus and one submission. Verify autofill and expiration separately when required. |

## Avoid false positives

Scope assertions by role and accessible name. Calendar cells also match `tbody td`. Check the visible and accessible values of animated numbers without relying on private Shadow DOM structure. Wait for observable state changes in animations, notifications, and file validation. Give one component ownership of focus at a time. For nested calendars, menus, and command panels, Escape should close only the top layer and leave the underlying dialog usable.
