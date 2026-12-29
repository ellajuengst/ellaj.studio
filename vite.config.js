import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // The folder the site is in, as on ellajuengst.github.io/ellaj.studio (see .github/workflows/deploy.yml).
  base: `${process.env.BASE_PATH ?? ''}/`,
  // svgr lets an SVG be imported as a component: import Logo from './logo.svg?react'
  plugins: [react(), svgr()],
  server: { port: 5180 },
  test: { environment: 'jsdom' },
})
