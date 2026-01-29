import dotenv from 'dotenv';
import path from 'path';

// Load environment variables once
const envPath = path.join(__dirname, '..', '.env');
dotenv.config({ path: envPath, override: true });

/**
 * Get baseURL based on configured environment
 */
export const getBaseURL = (): string => {
    const env = process.env.API_ENV || 'dev';
    const urls: Record<string, string | undefined> = {
        dev: process.env.API_BASE_URL_DEV,
        hml: process.env.API_BASE_URL_HML,
        prod: process.env.API_BASE_URL_PROD
    };

    const baseUrl = urls[env];
    if (!baseUrl) {
        console.warn(`⚠️  BASE_URL not configured for environment: ${env}, using default URL`);
        return 'https://fakestoreapi.com';
    }
    console.log(`✅ Using environment: ${env} - ${baseUrl}`);
    return baseUrl;
};

// Valid Playwright types
type TraceMode = 'on-first-retry' | 'off' | 'on' | 'retain-on-failure';
type ScreenshotMode = 'on' | 'off' | 'only-on-failure';
type ReportOpenMode = 'always' | 'never' | 'on-failure';
type BrowserName = 'chromium' | 'firefox' | 'webkit';

/**
 * Validate and return correct trace mode
 */
const getTraceMode = (): TraceMode => {
    const mode = process.env.API_TRACE_MODE;
    const validModes: TraceMode[] = ['on-first-retry', 'off', 'on', 'retain-on-failure'];
    return validModes.includes(mode as TraceMode) ? (mode as TraceMode) : 'on-first-retry';
};

/**
 * Validate and return correct screenshot mode
 */
const getScreenshotMode = (): ScreenshotMode => {
    const mode = process.env.API_SCREENSHOT_MODE;
    const validModes: ScreenshotMode[] = ['on', 'off', 'only-on-failure'];
    return validModes.includes(mode as ScreenshotMode) ? (mode as ScreenshotMode) : 'only-on-failure';
};

/**
 * Validate and return correct report open mode
 */
const getReportOpenMode = (): ReportOpenMode => {
    const mode = process.env.API_REPORT_HTML_OPEN;
    const validModes: ReportOpenMode[] = ['always', 'never', 'on-failure'];
    return validModes.includes(mode as ReportOpenMode) ? (mode as ReportOpenMode) : 'never';
};

/**
 * Validate and return correct browser name
 */
const getBrowserName = (): BrowserName => {
    const browser = process.env.API_BROWSER;
    const validBrowsers: BrowserName[] = ['chromium', 'firefox', 'webkit'];
    return validBrowsers.includes(browser as BrowserName) ? (browser as BrowserName) : 'chromium';
};

/**
 * Centralized environment configuration
 */
export const ENV_CONFIG = {
    // Current environment
    current: process.env.API_ENV || 'dev',

    // URLs
    baseURL: getBaseURL(),

    // API Endpoints
    endpoints: {
        products: process.env.API_ENDPOINT_PRODUCTS || '/products',
        users: process.env.API_ENDPOINT_USERS || '/users',
        carts: process.env.API_ENDPOINT_CARTS || '/carts',
        auth: process.env.API_ENDPOINT_AUTH || '/auth/login'
    },

    // Timeout settings
    timeout: Number(process.env.API_TIMEOUT) || 120000,

    // HTTP Headers
    headers: {
        contentType: process.env.API_HEADER_CONTENT_TYPE || 'application/json',
        accept: process.env.API_HEADER_ACCEPT || 'application/json'
    },

    // Test configuration
    test: {
        testDir: process.env.API_TEST_DIR || './tests',
        workers: Number(process.env.API_TEST_WORKERS) || 1,
        retries: Number(process.env.API_TEST_RETRIES) || 0,
        fullyParallel: process.env.API_TEST_FULLY_PARALLEL === 'true',
        traceMode: getTraceMode(),
        screenshotMode: getScreenshotMode(),
        globalSetupPath: process.env.API_GLOBAL_SETUP_PATH || './global-setup'
    },

    // Browser configuration
    browser: {
        name: getBrowserName()
    },

    // Report settings
    report: {
        htmlFolder: process.env.API_REPORT_HTML_FOLDER || 'playwright-report',
        htmlOpen: getReportOpenMode()
    }
};
