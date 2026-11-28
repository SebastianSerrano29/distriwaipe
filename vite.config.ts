import { defineConfig, type Plugin } from 'vite'
import fs from 'fs'
import path from 'path'
import { PAGES, type PageMeta } from './src/data/pages'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

// Genera un HTML por página (productos, nosotros...) con su propio título y descripción,
// para que Google, WhatsApp y Facebook muestren la vista previa correcta de cada enlace.
const SITE = 'https://distriwaipe.com'
const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function setMeta(html: string, attr: 'name' | 'property', key: string, value: string) {
  const pattern = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`)
  if (!pattern.test(html)) throw new Error(`index.html no tiene la etiqueta ${key}`)
  return html.replace(pattern, (_, start, end) => start + escapeHtml(value) + end)
}

function htmlForPage(base: string, page: PageMeta) {
  const url = SITE + page.path
  const shareTitle = page.shareTitle ?? page.title
  let html = base.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(page.title)}</title>`)
  html = setMeta(html, 'name', 'description', page.description)
  html = setMeta(html, 'property', 'og:title', shareTitle)
  html = setMeta(html, 'property', 'og:description', page.description)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'name', 'twitter:title', shareTitle)
  html = setMeta(html, 'name', 'twitter:description', page.description)
  return html.replace('</title>', () => `</title>
    <link rel="canonical" href="${url}" />`)
}

function pageHtmlFiles(): Plugin {
  let outDir = ''
  return {
    name: 'distriwaipe-paginas',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const base = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      for (const page of Object.values(PAGES)) {
        const file = page.path === '/'
          ? path.join(outDir, 'index.html')
          : path.join(outDir, page.path.slice(1), 'index.html')
        fs.mkdirSync(path.dirname(file), { recursive: true })
        fs.writeFileSync(file, htmlForPage(base, page))
      }
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    pageHtmlFiles(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
