# Bundled components

Use the [catalog](../catalog.md) to choose a component. See [packages.json](packages.json) for versions, paths, and original npm archives. The 10 libraries use 11 primary packages because dnd kit has separate React and helper packages.

| Library | Package | Version | Extracted files | Archive |
| --- | --- | --- | --- | --- |
| cmdk | `cmdk` | 1.1.1 | [README](cmdk/cmdk/README.md) · [Files](cmdk/cmdk/) | [tgz](cmdk/cmdk-1.1.1.tgz) |
| DayPicker | `@daypicker/react` | 10.0.3 | [README](DayPicker/react/README.md) · [Files](DayPicker/react/) | [tgz](DayPicker/daypicker-react-10.0.3.tgz) |
| dnd kit | `@dnd-kit/helpers` | 0.5.4 | [README](dnd%20kit/helpers/README.md) · [Files](dnd%20kit/helpers/) | [tgz](dnd%20kit/dnd-kit-helpers-0.5.4.tgz) |
| dnd kit | `@dnd-kit/react` | 0.5.4 | [README](dnd%20kit/react/README.md) · [Files](dnd%20kit/react/) | [tgz](dnd%20kit/dnd-kit-react-0.5.4.tgz) |
| Embla Carousel | `embla-carousel-react` | 8.6.0 | [README](Embla%20Carousel/embla-carousel-react/README.md) · [Files](Embla%20Carousel/embla-carousel-react/) | [tgz](Embla%20Carousel/embla-carousel-react-8.6.0.tgz) |
| Floating UI | `@floating-ui/react` | 0.27.20 | [README](Floating%20UI/react/README.md) · [Files](Floating%20UI/react/) | [tgz](Floating%20UI/floating-ui-react-0.27.20.tgz) |
| Input OTP | `input-otp` | 1.5.0 | [README](Input%20OTP/input-otp/README.md) · [Files](Input%20OTP/input-otp/) | [tgz](Input%20OTP/input-otp-1.5.0.tgz) |
| NumberFlow | `@number-flow/react` | 0.6.2 | [README](NumberFlow/react/README.md) · [Files](NumberFlow/react/) | [tgz](NumberFlow/number-flow-react-0.6.2.tgz) |
| React Dropzone | `react-dropzone` | 20.2.3 | [README](React%20Dropzone/react-dropzone/README.md) · [Files](React%20Dropzone/react-dropzone/) | [tgz](React%20Dropzone/react-dropzone-20.2.3.tgz) |
| Sonner | `sonner` | 2.0.8 | [README](Sonner/sonner/README.md) · [Files](Sonner/sonner/) | [tgz](Sonner/sonner-2.0.8.tgz) |
| TanStack Table | `@tanstack/react-table` | 9.3.8 | [README](TanStack%20Table/react-table/README.md) · [Files](TanStack%20Table/react-table/) | [tgz](TanStack%20Table/tanstack-react-table-9.3.8.tgz) |

TanStack Table includes [getting started](TanStack%20Table/react-table/skills/getting-started/GUIDE.md), [v8 migration](TanStack%20Table/react-table/skills/migrate-v8-to-v9/GUIDE.md), and [state](TanStack%20Table/react-table/skills/table-state/GUIDE.md) guides. The extracted copies use GUIDE.md and adjusted links to avoid registering extra skills. Original archives are unchanged.

## Check archives

Run from the edition directory containing SKILL.md. The command checks the SHA-512 digest against the lockfile and verifies the names and versions of primary packages. Without an argument it writes nothing.

```sh
node references/components/offline/prepare.mjs
```

The 58 supporting packages under offline/dependencies include transitive dependencies, React, build tools, and platform binaries for Windows x64. Use the host application's own dependency tree in production. Other platforms and projects may need additional packages.

## Run the examples

Start in the same edition directory with Node.js, npm, PowerShell 7, Python, Playwright, and Chrome available. The script copies [these examples](../examples/) into an isolated project. No global skill installation is required. Offline npm uses a new cache. Headless Chrome runs synthetic desktop and mobile interactions. Inspect results.json and the screenshots in the printed test directory.

```powershell
$test = Join-Path $env:TEMP ("frontend-reuse-" + [guid]::NewGuid().ToString("N"))
node "references/components/offline/prepare.mjs" $test
if ($LASTEXITCODE) { throw "Archive validation failed" }
Push-Location -LiteralPath $test
try {
  npm.cmd ci --offline --ignore-scripts --no-audit --no-fund --cache .\empty-cache
  if ($LASTEXITCODE) { throw "Offline installation failed" }
  & .\build.ps1
  python -B -X utf8 .\interactions.py
  if ($LASTEXITCODE) { throw "Interaction tests failed" }
} finally { Pop-Location }
$test
```
