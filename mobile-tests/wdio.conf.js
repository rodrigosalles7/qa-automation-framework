const path = require('path');

exports.config = {
    // ====================
    // Runner Configuration
    // ====================
    runner: 'local',
    port: 4723,

    // ==================
    // Specify Test Files
    // ==================
    specs: [
        './tests/**/*.test.js'
    ],
    exclude: [],

    // ============
    // Capabilities
    // ============
    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': 'Android Emulator',
        'appium:platformVersion': '13.0',
        'appium:automationName': 'UiAutomator2',
        'appium:app': path.join(process.cwd(), 'apps', 'SauceLabs.apk'),
        'appium:appWaitActivity': 'com.swaglabsmobileapp.MainActivity',
        'appium:autoGrantPermissions': true,
        'appium:noReset': false,
        'appium:fullReset': false,
        'appium:newCommandTimeout': 240,
        'appium:androidInstallTimeout': 90000,
    }],

    // ===================
    // Test Configurations
    // ===================
    logLevel: 'info',
    bail: 0,
    baseUrl: '',
    waitforTimeout: 30000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    services: ['appium'],

    framework: 'mocha',
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'reports/allure-results',
            disableWebdriverStepsReporting: false,
            disableWebdriverScreenshotsReporting: false,
        }]
    ],

    // =====
    // Hooks
    // =====
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,
        require: ['@babel/register']
    },

    /**
     * Gets executed once before all workers get launched.
     */
    onPrepare: function (config, capabilities) {
        console.log('🚀 Starting Mobile Test Execution...');
    },

    /**
     * Gets executed before a worker process is spawned
     */
    onWorkerStart: function (cid, caps, specs, args, execArgv) {
        console.log(`Worker ${cid} started`);
    },

    /**
     * Gets executed just before initialising the webdriver session
     */
    beforeSession: function (config, capabilities, specs) {
        console.log('Initializing session...');
    },

    /**
     * Gets executed before test execution begins
     */
    before: function (capabilities, specs) {
        // Set implicit wait
        browser.setTimeout({ 'implicit': 10000 });
    },

    /**
     * Runs before a WebdriverIO command gets executed.
     */
    beforeCommand: function (commandName, args) {
        // console.log(`Executing: ${commandName}`);
    },

    /**
     * Hook that gets executed after the suite has ended
     */
    afterSuite: function (suite) {
        // Take screenshot on failure
        if (suite.error) {
            const timestamp = new Date().getTime();
            browser.saveScreenshot(`./screenshots/error-${timestamp}.png`);
        }
    },

    /**
     * Gets executed after all tests are done
     */
    after: function (result, capabilities, specs) {
        console.log('Test execution completed');
    },

    /**
     * Gets executed after all workers got shut down and the process is about to exit
     */
    onComplete: function (exitCode, config, capabilities, results) {
        console.log('✅ All tests completed');
        console.log(`Exit code: ${exitCode}`);
    },
};