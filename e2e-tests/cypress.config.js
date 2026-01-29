const { defineConfig } = require('cypress');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild');
const { ENV_CONFIG } = require('./config/env.config');

module.exports = defineConfig({
    e2e: {
        baseUrl: ENV_CONFIG.baseURL,
        specPattern: ENV_CONFIG.cypress.specPattern,
        supportFile: ENV_CONFIG.cypress.supportFile,

        env: {
            TEST_USERNAME: ENV_CONFIG.credentials.username,
            TEST_PASSWORD: ENV_CONFIG.credentials.password
        },

        viewportWidth: ENV_CONFIG.cypress.viewportWidth,
        viewportHeight: ENV_CONFIG.cypress.viewportHeight,

        screenshotOnRunFailure: ENV_CONFIG.cypress.screenshotOnRunFailure,
        trashAssetsBeforeRuns: ENV_CONFIG.cypress.trashAssetsBeforeRuns,
        video: ENV_CONFIG.cypress.video,
        videoCompression: ENV_CONFIG.cypress.videoCompression,

        defaultCommandTimeout: ENV_CONFIG.timeouts.defaultCommand,
        pageLoadTimeout: ENV_CONFIG.timeouts.pageLoad,
        requestTimeout: ENV_CONFIG.timeouts.request,

        retries: {
            runMode: ENV_CONFIG.retries.runMode,
            openMode: ENV_CONFIG.retries.openMode
        },

        async setupNodeEvents(on, config) {
            await addCucumberPreprocessorPlugin(on, config);

            on(
                'file:preprocessor',
                createBundler({
                    plugins: [createEsbuildPlugin(config)],
                })
            );

            return config;
        },
    },
});