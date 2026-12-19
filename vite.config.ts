import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { caseStudies } from './src/data/caseStudies.ts'

const SITE = 'https://aye-chan-aung.github.io'

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * GitHub Pages serves static files, so after the build we write one HTML file per
 * case study (dist/projects/<slug>/index.html) with its own title, description and
 * canonical URL. The app reads the path and renders the matching page.
 * 404.html is a copy of the home page so unknown paths still load the site.
 */
function caseStudyPages(): Plugin {
  return {
    name: 'case-study-pages',
    apply: 'build',
    closeBundle() {
      const dist = fileURLToPath(new URL('./dist', import.meta.url))
      const html = readFileSync(resolve(dist, 'index.html'), 'utf8')
      for (const study of caseStudies) {
        const url = `${SITE}/projects/${study.slug}/`
        const title = escape(`${study.title} · Aye Chan Aung`)
        const desc = escape(study.description)
        const page = html
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${desc}$2`)
          .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${title}$2`)
          .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${desc}$2`)
          .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${title}$2`)
          .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${desc}$2`)
          .replace(/(<meta\s+property="og:type"\s+content=")[^"]*(")/, `$1article$2`)
          .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
        const dir = resolve(dist, 'projects', study.slug)
        mkdirSync(dir, { recursive: true })
        writeFileSync(resolve(dir, 'index.html'), page)
      }
      writeFileSync(resolve(dist, '404.html'), html)
    },
  }
}

// https://vite.dev/config/
// base '/' because the site deploys to the root repo Aye-Chan-Aung.github.io
export default defineConfig({
  base: '/',
  plugins: [react(), caseStudyPages()],
})
