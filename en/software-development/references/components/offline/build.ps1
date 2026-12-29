$ErrorActionPreference='Stop'
Push-Location -LiteralPath $PSScriptRoot
try {
& .\node_modules\.bin\tsc.cmd --noEmit --strict --skipLibCheck --target es2022 --module esnext --moduleResolution bundler --jsx react-jsx --types react,react-dom app.tsx
if ($LASTEXITCODE) {throw 'typecheck failed'}
& .\node_modules\.bin\esbuild.cmd app.tsx --bundle --jsx=automatic --outfile=bundle.js
if ($LASTEXITCODE) {throw 'build failed'}
} finally { Pop-Location }
