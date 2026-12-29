// Validate immutable packages and build a standalone test fixture in a NEW directory.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { join, resolve, dirname, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
const lab = dirname(fileURLToPath(import.meta.url)), root = dirname(lab)
const read = name => JSON.parse(readFileSync(name, 'utf8'))
const lock = read(join(lab, 'package-lock.json'))
const index = read(join(root, 'packages.json'))
const entries = Object.entries(index.packages)
const primary = entries.filter(([,row])=>row.library)
assert.equal(primary.length,11)
assert.equal(new Set(primary.map(([,row])=>row.library)).size,10)
for (const [name, row] of entries) {
  const entry = lock.packages['node_modules/' + name]
  const file = resolve(root,row.archive)
  assert.ok(file.startsWith(root + sep))
  assert.equal(entry.version, row.version, name)
  assert.equal(entry.integrity, 'sha512-'+createHash('sha512').update(readFileSync(file)).digest('base64'), name)
  // npm lockfiles expect an unescaped file: path, even in Chinese directories.
  entry.resolved='file:'+file.split(sep).join('/')
  if (row.library) {
    const manifest = read(join(root,row.folder,'package.json'))
    assert.equal(manifest.name,name)
    assert.equal(manifest.version,row.version)
  }
}
console.log('SHA-512 OK:', primary.length,'direct,',entries.length-primary.length,'supporting packages.')
if (process.argv[2]) {
  const dest = resolve(process.argv[2])
  const examples = join(dirname(root), 'examples')
  mkdirSync(dest)
  mkdirSync(join(dest,'examples'))
  for (const n of ['package.json','app.tsx','index.html','interactions.py','build.ps1','theme.css.d.ts']) {
    copyFileSync(join(lab,n), join(dest,n==='theme.css.d.ts'?'examples/'+n:n))
  }
  for (const f of ['calendar','carousel','commands','dropzone','metric','notice','otp','popover','sortable','table','theme']) {
    const n = f+(f==='theme'?'.css':'.tsx')
    copyFileSync(join(examples,n), join(dest,'examples',n))
  }
  writeFileSync(join(dest,'package-lock.json'), JSON.stringify(lock,null,2))
  console.log('Prepared',dest)
}
