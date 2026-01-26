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

    // Capabilities - Configuração do dispositivo/app
    capabilities: [{
        // Limita a 1 instância por capability
        maxInstances: 1,

        platformName: 'Android',
        'appium:deviceName': 'Android Emulator',
        // platformVersion removido para aceitar qualquer versão disponível
        'appium:automationName': 'UiAutomator2',
        'appium:app': path.join(process.cwd(), 'apps', 'SauceLabs.apk'),
        'appium:appWaitActivity': 'com.swaglabsmobileapp.MainActivity',
        'appium:autoGrantPermissions': true,

        // noReset: false força o app a resetar entre testes
        'appium:noReset': false,
        // fullReset: true desinstala e reinstala o app entre cada teste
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

    // Controle de paralelização - 1 teste por vez
    maxInstances: 1,

    // Limitar specs por worker
    specFileRetries: 0,

    // Desabilitar completamente compilação TypeScript
    autoCompileOpts: {
        autoCompile: false,
        tsNodeOpts: {
            transpileOnly: true,
            project: false
        }
    },

    // Usar Appium instalado localmente (não global)
    services: [['appium', {
        args: {
            relaxedSecurity: true
        }
    }]],
    framework: 'mocha',

    // Reporters - Relatórios dos testes (simples)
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
        console.log('🚀 Iniciando execução dos testes mobile...');
    },

    before: function () {
        browser.setTimeout({ 'implicit': 10000 });
    },

    afterTest: async function (test, context, { error, passed }) {
        console.log(`\n🔄 Finalizando teste: ${test.title}`);

        // Captura screenshot em caso de erro
        if (error) {
            const timestamp = new Date().getTime();
            await browser.saveScreenshot(`./screenshots/error-${timestamp}.png`);
            console.log(`📸 Screenshot de erro salvo: error-${timestamp}.png`);
        }

        // // Força o fechamento do app após cada teste
        // try {
        //     if (browser.isAndroid) {
        //         await browser.terminateApp('com.swaglabsmobileapp');
        //         console.log('📱 App fechado após o teste');
        //     }
        // } catch (e) {
        //     console.log('⚠️ Erro ao fechar app:', e.message);
        // }
    },

    onComplete: function (exitCode) {
        console.log('✅ Testes finalizados');
        console.log('📊 Relatórios gerados em: reports/junit (XML) e reports/json (JSON)');
        console.log('🧾 Para gerar um HTML simples: npm run report:simple');
    },
};