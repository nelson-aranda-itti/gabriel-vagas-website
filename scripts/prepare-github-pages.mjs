import { copyFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const publicDir = join(process.cwd(), '.output/public')

writeFileSync(join(publicDir, '.nojekyll'), '')
copyFileSync(join(publicDir, 'index.html'), join(publicDir, '404.html'))
