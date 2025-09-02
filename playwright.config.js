const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000, // Reduced from 60000
  retries: 0, // No retries for faster execution
  workers: 1, // Single worker for visual testing
  
  use: {
    headless: false,
    viewport: { width: 1920, height: 1080 },
    actionTimeout: 10000, // Reduced from 20000
    navigationTimeout: 15000, // Reduced from 30000
    ignoreHTTPSErrors: true,
    screenshot: 'on',
    video: 'off', // Disable video for faster execution
    trace: 'off', // Disable trace for faster execution
  },

  projects: [
    {
      name: 'chromium-headed',
      use: { 
        ...devices['Desktop Chrome'],
        headless: false,
        viewport: { width: 1920, height: 1080 }
      },
    }
  ],

  reporter: [
    ['list'],
    ['html', { 
      outputFolder: 'playwright-report', 
      open: 'always' 
    }]
  ],
});