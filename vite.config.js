import { readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { build, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { profile, socials } from './src/data/profile.js'

const HOST = 'https://infozen-git.github.io'

/** Adresse complète, robots.txt, sitemap et données structurées : tout suit le base path. */
function seo() {
  let url
  return {
    name: 'seo',
    configResolved: (config) => {
      url = HOST + config.base
    },
    transformIndexHtml: (html) => ({
      html: html.replaceAll('__URL__', url),
      tags: [
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: profile.firstName,
            alternateName: profile.brand,
            description: profile.headline,
            jobTitle: 'Technicien informatique en alternance',
            url,
            sameAs: socials.filter(({ id }) => id !== 'discord').map(({ href }) => href),
          }),
        },
      ],
    }),
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nSitemap: ${url}sitemap.xml\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>\n`,
      })
    },
  }
}

/** Écrit la page déjà rendue dans index.html : lisible par les moteurs, et sans JavaScript. */
function prerender() {
  let config
  return {
    name: 'prerender',
    apply: 'build',
    configResolved: (resolved) => {
      config = resolved
    },
    async closeBundle() {
      const outDir = resolve(config.root, 'node_modules/.prerender')
      await build({
        configFile: false,
        logLevel: 'error',
        root: config.root,
        base: config.base,
        plugins: [react()],
        build: { ssr: 'src/App.jsx', outDir, emptyOutDir: true, copyPublicDir: false },
      })
      const [{ createElement }, { renderToString }, { default: App }] = await Promise.all([
        import('react'),
        import('react-dom/server'),
        import(pathToFileURL(resolve(outDir, 'App.js')).href),
      ])
      const page = resolve(config.root, config.build.outDir, 'index.html')
      const empty = '<div id="root"></div>'
      const html = await readFile(page, 'utf8')
      if (!html.includes(empty)) throw new Error(`prerender : ${empty} introuvable dans index.html`)
      await writeFile(page, html.replace(empty, () => `<div id="root">${renderToString(createElement(App))}</div>`))
      await rm(outDir, { recursive: true })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo(), prerender()],
})
