// The store is closed. This build ships one self-contained lock page and
// nothing else, so no product data or app route is reachable from the site.
// The full app source stays in the repo; `npm run build:app` still builds it.
import { copyFileSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const dist = join(root, 'dist')
const page = join(root, 'lock', 'index.html')

rmSync(dist, { recursive: true, force: true })
mkdirSync(dist, { recursive: true })
copyFileSync(page, join(dist, 'index.html'))
copyFileSync(page, join(dist, '404.html'))

console.log('lock-build: dist/ now holds only the lock page')
