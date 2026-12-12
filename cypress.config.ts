import { defineConfig } from 'cypress';

export default defineConfig({
  video: true,
  screenshotOnRunFailure: true,
  viewportWidth: 1280,
  viewportHeight: 720,
  defaultCommandTimeout: 12000,
  requestTimeout: 20000,
  responseTimeout: 20000,
  retries: {
    runMode: 1,
    openMode: 0,
  },
  allowCypressEnv: false,
  expose: {
    apiUrl: 'https://conduit-api.bondaracademy.com/api',
  },
  e2e: {
    baseUrl: 'https://conduit.bondaracademy.com',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    testIsolation: true,
  },
});
