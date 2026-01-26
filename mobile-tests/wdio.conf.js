const path = require('path');

exports.config = {
    // Runner Configuration
    runner: 'local',
    port: 4723,

    // Specify Test Files
    specs: [
        './tests/**/*.test.js'
    ],
    exclude: [],

    // Capabilities - Device/app configuration
    capabilities: [{
        // Limit to 1 instance per capability
        maxInstances: 1,

        platformName: 'Android',
        'appium:deviceName': 'Android Emulator',
        // platformVersion removed to accept any available version
        'appium:automationName': 'UiAutomator2',
        'appium:app': path.join(process.cwd(), 'apps', 'SauceLabs.apk'),
        'appium:appWaitActivity': 'com.swaglabsmobileapp.MainActivity',
        'appium:autoGrantPermissions': true,

        // noReset: false forces the app to reset between tests
        'appium:noReset': false,
        // fullReset: true uninstalls and reinstalls the app between each test
        'appium:fullReset': false,

        'appium:newCommandTimeout': 240,
        'appium:androidInstallTimeout': 90000,
    }],

    // Test Configurations
    logLevel: 'info',
    bail: 0,
    baseUrl: 'http://localhost',
    waitforTimeout: 30000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    // Parallelization control - 1 test at a time
    maxInstances: 1,

    // Limit specs per worker
    specFileRetries: 0,

    // Completely disable TypeScript compilation
    autoCompileOpts: {
        autoCompile: false,
        tsNodeOpts: {
            transpileOnly: true,
            project: false
        }
    },

    // Use locally installed Appium (not global)
    services: [['appium', {
        args: {
            relaxedSecurity: true
        }
    }]],
    framework: 'mocha',

    // Reporters - Test reports (simple)
    reporters: [
        'spec',
        ['junit', {
            outputDir: 'reports/junit',
            outputFileFormat: function (opts) {
                return `results-${opts.cid}.xml`;
            }
        }],
        ['json', {
            outputDir: 'reports/json'
        }]
    ],


    // Mocha Configuration
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    // Hooks
    onPrepare: function () {
        console.log('🚀 Starting mobile test execution...');
    },

    before: function () {
        browser.setTimeout({ 'implicit': 10000 });
    },

    afterTest: async function (test, context, { error, passed }) {
        console.log(`\n🔄 Finishing test: ${test.title}`);

        // Capture screenshot on error
        if (error) {
            const timestamp = new Date().getTime();
            await browser.saveScreenshot(`./screenshots/error-${timestamp}.png`);
            console.log(`📸 Error screenshot saved: error-${timestamp}.png`);
        }
    },

    onComplete: function (exitCode) {
        console.log('✅ Tests completed');
        console.log('📊 Reports generated in: reports/junit (XML) and reports/json (JSON)');
        console.log('🧾 To generate a simple HTML: npm run report:simple');
    },
};