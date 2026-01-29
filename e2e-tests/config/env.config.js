require('dotenv').config();
const path = require('path');

/**
 * Get baseURL based on configured environment
 */
const getBaseURL = () => {
    const env = process.env.E2E_ENV || 'dev';
    const urls = {
        dev: process.env.E2E_BASE_URL_DEV,
        hml: process.env.E2E_BASE_URL_HML,
        prod: process.env.E2E_BASE_URL_PROD
    };

    const baseUrl = urls[env];
    if (!baseUrl) {
        console.warn(`⚠️  BASE_URL not configured for environment: ${env}, using default URL`);
        return 'https://www.saucedemo.com';
    }
    console.log(`✅ Using environment: ${env} - ${baseUrl}`);
    return baseUrl;
};

/**
 * Validate and return correct browser
 */
const getBrowser = () => {
    const browser = process.env.E2E_BROWSER || 'chrome';
    const validBrowsers = ['chrome', 'firefox', 'edge', 'electron'];
    return validBrowsers.includes(browser) ? browser : 'chrome';
};

/**
 * Centralized environment configuration
 */
const ENV_CONFIG = {
    // Current environment
    current: process.env.E2E_ENV || 'dev',

    // URLs
    baseURL: getBaseURL(),

    // Test credentials
    credentials: {
        username: process.env.E2E_TEST_USERNAME || 'standard_user',
        password: process.env.E2E_TEST_PASSWORD || 'secret_sauce'
    },

    // Cypress configuration
    cypress: {
        specPattern: process.env.E2E_SPEC_PATTERN || 'cypress/e2e/features/**/*.feature',
        supportFile: process.env.E2E_SUPPORT_FILE || 'cypress/support/e2e.js',
        viewportWidth: Number(process.env.E2E_VIEWPORT_WIDTH) || 1280,
        viewportHeight: Number(process.env.E2E_VIEWPORT_HEIGHT) || 720,
        viewportMobileWidth: Number(process.env.E2E_VIEWPORT_MOBILE_WIDTH) || 375,
        viewportMobileHeight: Number(process.env.E2E_VIEWPORT_MOBILE_HEIGHT) || 812,
        screenshotOnRunFailure: process.env.E2E_SCREENSHOT_ON_FAILURE !== 'false',
        trashAssetsBeforeRuns: process.env.E2E_TRASH_ASSETS_BEFORE_RUNS === 'true',
        video: process.env.E2E_VIDEO_RECORDING === 'true',
        videoCompression: Number(process.env.E2E_VIDEO_COMPRESSION) || 32
    },

    // Timeout settings
    timeouts: {
        defaultCommand: Number(process.env.E2E_DEFAULT_COMMAND_TIMEOUT) || 10000,
        pageLoad: Number(process.env.E2E_PAGE_LOAD_TIMEOUT) || 30000,
        request: Number(process.env.E2E_REQUEST_TIMEOUT) || 10000
    },

    // Retry configuration
    retries: {
        runMode: Number(process.env.E2E_RETRIES_RUN_MODE) || 0,
        openMode: Number(process.env.E2E_RETRIES_OPEN_MODE) || 0
    },

    // Browser configuration
    browser: {
        name: getBrowser()
    },

    // Report configuration
    report: {
        jsonDir: process.env.E2E_REPORT_JSON_DIR || './cucumber-reports',
        reportPath: process.env.E2E_REPORT_PATH || './cucumber-reports',
        reportName: process.env.E2E_REPORT_NAME || 'E2E Test Report',
        pageTitle: process.env.E2E_REPORT_PAGE_TITLE || 'E2E Test Report',
        theme: process.env.E2E_REPORT_THEME || 'bootstrap',
        projectName: process.env.E2E_PROJECT_NAME || 'QA Automation Framework',
        projectVersion: process.env.E2E_PROJECT_VERSION || '1.0.0'
    }
};

module.exports = { ENV_CONFIG };
