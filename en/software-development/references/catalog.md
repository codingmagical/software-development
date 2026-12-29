# Component catalog and API reference

Use the table to open one relevant example. Versions record the React 19 test baseline. Follow the application's actual resolution and matching official documentation.

## Bundled packages

Browse the [package directory](components/README.md) or look up `packages[name]` in the [manifest](components/packages.json). Paths are relative to `references/components/`. For each primary package, `version` identifies the snapshot, `folder` points to extracted files, and `archive` identifies the original npm tarball. Check both dnd kit packages individually. Follow the package exports and type declarations, for example from [Sonner](components/Sonner/sonner/README.md).

Use local files when versions match. If they differ, use the installed package and its official versioned documentation. Do not change the application to match this snapshot. Extracted folders lack a complete dependency tree. Import by package name, keep project lockfiles intact, and check peers and transitive availability offline. For archive maintenance, run `node references/components/offline/prepare.mjs` from the skill root. See [isolated tests](components/README.md#run-the-examples).

## Before installing

- Inspect the consuming manifest, lockfile, package manager, CI, shared packages, `components.json`, and local UI wrappers. Use `npm ls <package> --all`, `pnpm why <package>`, or `yarn why <package>` to trace dependencies. The root may resolve a different version.
- Check versioned official docs or the matching release tag, README, source, types, and migration notes. Verify import paths, controlled state, event signatures, CSS, peers, and SSR. For public packages only, `npm view <package>@<version> version peerDependencies repository.url` can help.
- Use only the needed command. Adapt pins to project policy. Use the existing manager's add command for pnpm, Yarn, or Bun. From the workspace root use `npm install -w <workspace> <package>`, `pnpm --filter <workspace> add <package>`, or `yarn workspace <workspace> add <package>`. Respect catalogs and overrides. Inspect manifest and lockfile changes. Avoid mixing managers or forcing peer conflicts.
- The examples cover individual interactions. Supply real application state, routes, upload transport, and authentication. Keep hooks inside existing client boundaries. See [scoped styles](examples/theme.css).

| Need | Example installation | Official resources and local example |
| --- | --- | --- |
| Commands and search | `npm i cmdk@1.1.1` | [Repository](https://github.com/dip/cmdk#readme) · [Example](examples/commands.tsx) |
| Notifications | `npm i sonner@2.0.8` | [Repository](https://github.com/emilkowalski/sonner) · [Docs](https://sonner.emilkowal.ski/toast) · [Example](examples/notice.tsx) |
| Anchored overlays | `npm i @floating-ui/react@0.27.20` | [Repository](https://github.com/floating-ui/floating-ui) · [Docs](https://floating-ui.com/docs/popover) · [Example](examples/popover.tsx) |
| Animated metrics | `npm i @number-flow/react@0.6.2` | [Repository](https://github.com/barvian/number-flow) · [Docs](https://number-flow.barvian.me/) · [Example](examples/metric.tsx) |
| Carousel | `npm i embla-carousel-react@8.6.0` | [Repository](https://github.com/davidjerleke/embla-carousel) · [Docs](https://www.embla-carousel.com/docs/v8/get-started/react) · [Example](examples/carousel.tsx) |
| Data grid | `npm i @tanstack/react-table@9.3.8` | [Repository](https://github.com/TanStack/table) · [Docs](https://tanstack.com/table/latest/docs/framework/react/quick-start) · [Example](examples/table.tsx) |
| Reordering | `npm i @dnd-kit/react@0.5.4 @dnd-kit/helpers@0.5.4` | [Repository](https://github.com/clauderic/dnd-kit) · [Docs](https://dndkit.com/react/guides/sortable-state-management/) · [Example](examples/sortable.tsx) |
| File selection | `npm i react-dropzone@20.2.3` | [Repository](https://github.com/react-dropzone/react-dropzone) · [Docs](https://react-dropzone.js.org/) · [Example](examples/dropzone.tsx) |
| Date range | `npm i @daypicker/react@10.0.3` | [Repository](https://github.com/gpbl/react-day-picker) · [Docs](https://daypicker.dev/start) · [Example](examples/calendar.tsx) |
| One-time codes | `npm i input-otp@1.5.0` | [Repository](https://github.com/guilhermerodz/input-otp) · [Docs](https://input-otp.rodz.dev/) · [Example](examples/otp.tsx) |

## Integration notes

- **cmdk** combines `Command.Input`, `List`, `Empty`, and `Item`. Give each item a unique stable value, keywords, and an onSelect handler. Embed Command in an existing modal or control Command.Dialog via open/onOpenChange. Register Ctrl/Cmd+K once, respecting composition, repeats, and editor focus. Clean up on unmount. For server ranking, disable local filtering with `shouldFilter={false}` and discard stale responses.
- **Sonner** uses a shared [Toaster](https://sonner.emilkowal.ski/toaster) or the app's notification wrapper. Use toast.success/error, toast.promise, or update toast.loading by ID. Give concurrent jobs separate IDs. Dismiss by ID, preserve retries, and keep mandatory decisions and field errors in dialogs or inline.
- **Floating UI** can provide positioning alone via @floating-ui/react-dom. Check @floating-ui/dom or @floating-ui/vue for other stacks. The [React API](https://floating-ui.com/docs/react) binds refs.setReference, refs.setFloating, and floatingStyles. Combine offset, flip, shift, and height limits. Use autoUpdate on mount and clean up persistent nodes. Compose click, dismiss, semantics, and focus with useInteractions. Interactive content needs more than hover.
- **NumberFlow** uses a default import and raw numeric value. Set locales, format, prefix, and suffix. Preserve units, signs, precision, and missing values. Respect respectMotionPreference. Disable animated or throttle display for rapid updates. Intl.NumberFormat handles static numbers. Use the official adapter for Vue, Svelte, or vanilla JS.
- **Embla 8** returns a viewport ref and a delayed API from useEmblaCarousel. Use scrollPrev, scrollNext, scrollTo, selectedScrollSnap, canScrollPrev, and canScrollNext. Subscribe to [select and reInit](https://www.embla-carousel.com/docs/v8/api/events) and remove the same callbacks. For multiple visible slides track snaps and visibility. Configure looping separately from autoplay and provide pause and focus behavior. Consider CSS scroll-snap for simple browsing.
- **TanStack Table** should fill a gap in the existing grid. In v9 use tableFeatures, useTable, and table.FlexRender. Client sorting needs rowSortingFeature, createSortedRowModel(), and sortFns. Pagination needs rowPaginationFeature and createPaginatedRowModel(). Use row.getAllCells() for sorting alone. Register visibility before rendering visible cells. Check [state subscriptions](https://tanstack.com/table/latest/docs/framework/react/guide/table-state). [Version 8](https://tanstack.com/table/v8/docs/framework/react/react-table) uses useReactTable, getCoreRowModel(), getSortedRowModel(), and flexRender. Keep filtering, sorting, and pagination on the same side of the network. Stabilize row IDs, columns, and data. Sort raw numbers. Evaluate virtualization separately.
- **dnd kit** pairs [DragDropProvider](https://dndkit.com/react/quickstart/) with [useSortable](https://dndkit.com/react/hooks/use-sortable/), ref, handleRef, stable IDs, and current indices. Check event.canceled before applying move in onDragEnd. Restore a snapshot on cancellation or rejected cross-column saves. Existing @dnd-kit/core and @dnd-kit/sortable projects should keep DndContext, SortableContext, and their sensors. Keep generations separate. Use a file picker for OS file drops.
- **React Dropzone** supports useDropzone with accept, maxSize, maxFiles, multiple, and onDrop. Merge handlers through getRootProps and getInputProps. Show acceptedFiles and fileRejections. Distinguish per-batch and cumulative limits. Keep transport, authentication, server validation, cancellation, and retries in the app. Extend existing upload controls where possible.
- **DayPicker** uses @daypicker/react and its styles in [v10](https://daypicker.dev/upgrading). Inspect existing react-day-picker wrappers before installing. Pair mode (single, multiple, range) with selected/onSelect. Match locale and timeZone. [Range limits](https://daypicker.dev/selections/range-mode) count nights, so seven inclusive dates span six nights. Use disabled and excludeDisabled. Check cross-zone dates independently. Do not truncate UTC strings for local days.
- **Input OTP** uses one OTPInput and a render function over slots. Use numeric inputMode, REGEXP_ONLY_DIGITS, maxLength, and a string to preserve leading zeros. Choose pasteTransformer deliberately. Submit once through onComplete or explicit submit. Keep verification and rate limits on the server. Never log real codes.

## Starting points

| Product | Capabilities to check first |
| --- | --- |
| SaaS dashboard | cmdk, TanStack Table, Sonner, DayPicker |
| Product site | NumberFlow, Embla, Floating UI |
| Project management | dnd kit, DayPicker, TanStack Table |
| Sign-in and file management | Input OTP, React Dropzone, Sonner |

For a station report built with Ant Design, inspect RangePicker, Table, and the existing message wrapper before adding date filters and export feedback. If these already cover the task, add zero packages. Evaluate drag-and-drop separately only if a required cross-group interaction is missing.
