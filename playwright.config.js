import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4174 --strictPort --bypass-lock',
    url: process.env.QA_URL || 'http://127.0.0.1:4174/prokuhni/',
    reuseExistingServer: true,
  },
})
