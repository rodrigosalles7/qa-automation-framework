const { defineConfig } = require('cypress');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild');
require('dotenv').config();

const getBaseUrl = () => {
    const env = process.env.ENV || 'prod';
    const urls = {
        dev: process.env.BASE_URL_DEV,
        hml: process.env.BASE_URL_HML,
        prod: process.env.BASE_URL_PROD
    };
    
    const baseUrl = urls[env];
    if (!baseUrl) {
        throw new Error(`BASE_URL not configured for environment: ${env}`);
    }
    return baseUrl;
};

module.exports = defineConfig({
    e2e: {
        baseUrl: getBaseUrl(),
        specPattern: 'cypress/e2e/features/**/*.feature',
        supportFile: 'cypress/support/e2e.js',

        env: {
            TEST_USERNAME: process.env.TEST_USERNAME,
            TEST_PASSWORD: process.env.TEST_PASSWORD
        },

        // viewportWidth: 1280,
        // viewportHeight: 720,

        screenshotOnRunFailure: true,
        trashAssetsBeforeRuns: false,

        defaultCommandTimeout: 10000,
        pageLoadTimeout: 30000,
        requestTimeout: 10000,

        retries: {
            runMode: 0,
            openMode: 0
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