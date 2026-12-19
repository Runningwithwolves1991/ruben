import { defineConfig } from 'vite'
import { copyFileSync, readdirSync } from 'node:fs'

const pages = Object.fromEntries(
  readdirSync('.')
    .filter((file) => file.endsWith('.html'))
    .map((file) => [file.replace(/\.html$/, ''), file]),
)

// robots.txt, sitemap.xml, the testimonial videos and the result-card images
// are referenced by plain paths, so they are copied as they are.
const rootFiles = () => [
  'robots.txt',
  'sitemap.xml',
  ...readdirSync('.').filter((file) => /^(testimonial-.*\.mp4|case-.*\.webp)$/.test(file)),
]

const copyRootFiles = () => ({
  name: 'copy-root-files',
  apply: 'build',
  closeBundle() {
    for (const file of rootFiles()) copyFileSync(file, `dist/${file}`)
  },
})

// Flat build: every file lands directly in dist/, with no assets/ subfolder.
export default defineConfig({
  base: './',
  plugins: [copyRootFiles()],
  build: {
    assetsDir: '',
    assetsInlineLimit: 0,
    rollupOptions: {
      input: pages,
      output: {
        entryFileNames: '[name]-[hash].js',
        chunkFileNames: '[name]-[hash].js',
        assetFileNames: '[name]-[hash][extname]',
      },
    },
  },
})
