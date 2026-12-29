#!/usr/bin/env node
// Read locally only. Treat source matches as leads, not a dependency graph.
import fs from 'node:fs'
import path from 'node:path'

const input = process.argv[2] || '.'
const start = path.resolve(input)
if (!fs.existsSync(start)) {
  console.error('Target not found:', start)
  process.exit(2)
}
const dir = fs.statSync(start).isDirectory() ? start : path.dirname(start)
const exists = fs.existsSync
const json = file => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))
const parents = []
for (let p = dir; ; p = path.dirname(p)) {
  parents.push(p)
  if (exists(path.join(p, '.git')) || path.dirname(p) === p) break
}
const lockNames = ['pnpm-lock.yaml','yarn.lock','package-lock.json','npm-shrinkwrap.json','bun.lock','bun.lockb','deno.lock']
const manifests = parents.filter(p => exists(path.join(p,'package.json')))
const pkg = manifests[0] || dir
const report = {target:pkg, manifests:[], markers:[], paths:[], imports:[], limits:[]}
const capability = /cmdk|command[-_]?palette|kbar|sonner|toast|notistack|floating-ui|popper|number-flow|countup|embla|carousel|swiper|tanstack\/.*table|react-table|data-?grid|ag-grid|dnd-kit|drag-drop|sortable|dropzone|uppy|filepond|daypicker|day-picker|date-?picker|calendar|input-otp|otp-input/i
const framework = /^(antd|element-plus|naive-ui|vuetify|vant|primevue|primereact|react-aria-components|shadcn|bootstrap|radix-ui|tailwindcss|nuxt|next|react|react-dom|svelte|vue|solid-js|astro|angular|preact|lit|vite|typescript|@?[^/]+\/(ui|design-system|components))$/i
const suite = /^@(mui|mantine|chakra-ui|heroui|radix-ui|headlessui|base-ui|fluentui|arco-design|ant-design|react-aria|angular|nextui-org|mui-x)\//i
const relevant = n => capability.test(n) || framework.test(n) || suite.test(n)
function declaredVersion(v) {
  // Avoid emitting registry credentials or repository URLs.
  return typeof v === 'string' && /^(?:workspace:|catalog:)?[~^<>=*0-9a-zA-Z.| +_-]+$/.test(v) ? v : '(alias, local or other spec)'
}
function installed(from,name) {
  if (!/^(?:@[\w.-]+\/)?[\w.-]+$/.test(name) || name.includes('..')) return null
  for (const dir of parents.slice(parents.indexOf(from))) {
    const file = path.join(dir,'node_modules',name,'package.json')
    if (exists(file)) {
      try {
        const p=json(file)
        return {name:p.name, version:p.version, file}
      } catch { return {file, error:'invalid manifest'} }
    }
  }
  return null
}
for (const p of parents) {
  const files = [...lockNames,'pnpm-workspace.yaml','components.json','.pnp.cjs','lerna.json','nx.json','turbo.json'].filter(n=>exists(path.join(p,n)))
  if (files.length) report.markers.push({folder:p, files})
  if (!manifests.includes(p)) continue
  const m = json(path.join(p,'package.json'))
  const deps = []
  for (const group of ['dependencies','devDependencies','peerDependencies','optionalDependencies']) {
    for (const [n,v] of Object.entries(m[group]||{})) {
      const match = String(v).match(/^npm:((?:@[\w.-]+\/)?[\w.-]+)/)
      if (relevant(n) || (match && relevant(match[1]))) {
        deps.push({name:n, aliasFor:match?.[1], group, declared:declaredVersion(v), installed:installed(p,n)})
      }
    }
  }
  report.manifests.push({folder:p, scope:p===pkg?'target':'ancestor', manager:m.packageManager?.match(/^(?:npm|pnpm|yarn|bun)@[\w.-]+/)?.[0], workspaces:Boolean(m.workspaces), deps})
}
if (!manifests.length) report.limits.push('No ancestor package.json. Inspect framework, templates and CDN imports manually.')
const ignore = new Set(['node_modules','dist','out','build','coverage','vendor','target','generated','storybook-static','__pycache__'])
const candidate = /(?:^|[/\\])(?:ui|components|design-system|composables|tokens|theme)(?:[/\\]|[.])|command|popover|tooltip|dropdown|toast|notifi|carousel|swiper|animat.*number|table|grid|calendar|date.?picker|drag|sortable|dropzone|upload|otp|pin.?input|tailwind\.config|global[s]?\.css/i
const seen = new Set()
let count=0, bytes=0, skipped=0
function scan(p) {
  let children
  try {children=fs.readdirSync(p,{withFileTypes:true})} catch {skipped++; return}
  for (const entry of children) {
    if (++count > 12000) return
    const n=entry.name, f=path.join(p,n)
    if (n.startsWith('.') || ignore.has(n) || entry.isSymbolicLink()) continue
    if (entry.isDirectory()) { scan(f); continue }
    if (!entry.isFile() || !/\.(?:[mc]?[jt]sx?|vue|svelte|astro|html|css|scss|less)$/i.test(n) || /(?:\.min\.js|\.d\.ts)$/.test(n)) continue
    const rel=path.relative(pkg,f)
    if (candidate.test(rel)) report.paths.push(rel)
    if (/\.(css|scss|less)$/i.test(n)) continue
    try {
      const size=fs.statSync(f).size
      if (size>512*1024 || bytes+size>16*1024*1024) {skipped++;continue}
      bytes+=size
      const text=fs.readFileSync(f,'utf8')
      for (const m of text.matchAll(/(?:\bfrom\s*|\bimport\s*(?:\(\s*)?|\brequire\s*\(\s*)['"]([@~.\w/-]+)['"]/g)) {
        const spec=m[1]
        if (!seen.has(spec) && (relevant(spec)||candidate.test(spec))) {
          report.imports.push({spec,example:rel})
          seen.add(spec)
        }
      }
    } catch {skipped++}
  }
}
scan(pkg)
if (count>12000 || skipped) report.limits.push('Partial scan. Check workspace aliases, ignored paths and large files manually.')
for (const key of ['paths','imports']) if (report[key].length>80) {
  report.limits.push(key+' truncated to 80')
  report[key]=report[key].slice(0,80)
}
console.log(JSON.stringify(report,null,2))
