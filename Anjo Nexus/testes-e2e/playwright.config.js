const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  use: {
    baseURL: 'http://127.0.0.1:5501/MVPs/Vers%C3%A3o%20Atual/front',
    headless: true,
    screenshot: 'only-on-failure',
  },
});
