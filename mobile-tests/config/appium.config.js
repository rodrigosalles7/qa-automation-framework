/**
 * Appium configuration for mobile tests
 */

module.exports = {
    // Appium server configuration
    server: {
        host: 'localhost',
        port: 4723,
        path: '/',
    },

    // Android device configuration
    android: {
        platformName: 'Android',
        platformVersion: '13.0', // Adjust according to your emulator/device
        deviceName: 'Android Emulator',
        automationName: 'UiAutomator2',
        appPackage: 'com.swaglabsmobileapp',
        appActivity: 'com.swaglabsmobileapp.MainActivity',
        autoGrantPermissions: true,
        noReset: false,
        fullReset: false,
        newCommandTimeout: 240000,
        androidInstallTimeout: 90000,
    },

    // Timeouts
    timeouts: {
        implicit: 10000,
        explicit: 30000,
        pageLoad: 30000,
    },

    // Test credentials
    testUsers: {
        standard: {
            username: 'standard_user',
            password: 'secret_sauce',
        },
        locked: {
            username: 'locked_out_user',
            password: 'secret_sauce',
        },
        invalid: {
            username: 'invalid@example.com',
            password: 'wrongpassword',
        },
    },

    // Form test data
    testData: {
        validForm: {
            fullName: 'John Smith',
            addressLine1: '123 Test Street',
            addressLine2: 'Apt 45',
            city: 'New York',
            state: 'NY',
            zipCode: '12345',
            country: 'United States',
        },
        invalidForm: {
            fullName: '',
            addressLine1: '',
            city: '',
            state: '',
            zipCode: 'invalid',
            country: '',
        },
    },

    // Screenshot configuration
    screenshots: {
        enabled: true,
        path: './screenshots',
        onFailure: true,
    },

    // Report configuration
    reporting: {
        outputDir: './reports',
        allure: true,
    },
};