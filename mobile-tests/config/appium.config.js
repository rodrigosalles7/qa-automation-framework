/**
 * Configurações do Appium para testes mobile
 */

module.exports = {
    // Configurações do servidor Appium
    server: {
        host: 'localhost',
        port: 4723,
        path: '/',
    },

    // Configurações do dispositivo Android
    android: {
        platformName: 'Android',
        platformVersion: '13.0', // Ajuste conforme seu emulador/dispositivo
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

    // Credenciais de teste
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

    // Dados de formulário
    testData: {
        validForm: {
            fullName: 'João Silva',
            addressLine1: 'Rua Teste, 123',
            addressLine2: 'Apt 45',
            city: 'Rio de Janeiro',
            state: 'RJ',
            zipCode: '12345-678',
            country: 'Brazil',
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

    // Configurações de captura de tela
    screenshots: {
        enabled: true,
        path: './screenshots',
        onFailure: true,
    },

    // Configurações de relatório
    reporting: {
        outputDir: './reports',
        allure: true,
    },
};