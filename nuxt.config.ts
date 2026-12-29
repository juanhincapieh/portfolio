import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    // Not the default /_nuxt/: the first deploys let browsers cache 404s there for a year.
    buildAssetsDir: '/_app/',
    head: {
      htmlAttrs: { lang: 'en' },
      // Draw under the iPhone's notch and Safari's bars: docs/adr/0001.
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      meta: [{ name: 'theme-color', content: '#0a0a0a' }], // neutral-950
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },
  // No generated about/ folder: on Windows it would merge with public/About and
  // break its image paths, which are case-sensitive once deployed.
  experimental: { payloadExtraction: false },
  // Runs on a Cloudflare Worker; name and domain are in wrangler.jsonc.
  nitro: {
    preset: 'cloudflare_module',
    cloudflare: { deployConfig: true, nodeCompat: true },
    // Linked pages are built ahead and served as static files.
    // about.html, not about/index.html (see payloadExtraction).
    prerender: { routes: ['/'], crawlLinks: true, autoSubfolderIndex: false },
  },
  // Pictures keep their name when they change, so browsers keep them for a day, not forever.
  // Without this they are asked for again on every page change.
  routeRules: Object.fromEntries(['/Hero/**', '/About/**', '/Showcase/**'].map(path => [path, { headers: { 'cache-control': 'public, max-age=86400' } }])),
  hooks: {
    // As a hook, so it reaches only the Worker, not the dev server or the prerenderer.
    'nitro:init'(nitro) {
      if (!nitro.options.dev) nitro.options.entry = fileURLToPath(new URL('./server/worker.ts', import.meta.url))
    },
  },
  // Registers <VueLenis> and useLenis() (smooth scrolling).
  modules: ['lenis/nuxt'],
  css: ['lenis/dist/lenis.css', './app/assets/css/main.css'],
  components: [
    // Only register .vue files as components, so co-located .ts files
    // (types, barrels, data) are not picked up as components.
    { path: '~/components', extensions: ['.vue'] },
  ],
  vite: {
    plugins: [
      tailwindcss(),
    ],
    // Pre-bundle deps Vite otherwise discovers at runtime (avoids a dev page reload).
    optimizeDeps: {
      include: [
        '@vue/devtools-core',
        '@vue/devtools-kit',
        '@lucide/vue',
        'gsap',
        'lenis',
        'lenis/vue',
        'ogl',
      ],
    },
  },
})
