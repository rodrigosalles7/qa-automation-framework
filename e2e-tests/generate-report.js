const report = require('multiple-cucumber-html-reporter');
const fs = require('fs');
const path = require('path');

const cucumberJsonPath = path.join(__dirname, 'cucumber-reports', 'cucumber-report.json');

if (!fs.existsSync(cucumberJsonPath)) {
    console.error('❌ Arquivo cucumber-report.json não encontrado!');
    console.log('Execute os testes primeiro: npm test');
    process.exit(1);
}

report.generate({
    jsonDir: './cucumber-reports',
    reportPath: './cucumber-reports',
    reportName: 'E2E Test Report - Sauce Demo',
    pageTitle: 'Relatório de Testes E2E',
    displayDuration: true,
    displayReportTime: true,
    theme: 'bootstrap',
    scenarioScreenshot: true,
    showScenariosSummary: true,
    showFeaturesSummary: true,

    metadata: {
        browser: {
            name: 'chrome',
            version: 'latest'
        },
        device: 'Local Machine',
        platform: {
            name: process.platform,
            version: process.version
        }
    },
    customData: {
        title: 'Informações do Projeto',
        data: [
            { label: 'Projeto', value: 'QA Automation Framework' },
            { label: 'Release', value: '1.0.0' },
            { label: 'Ambiente', value: 'Test' },
            { label: 'Executado em', value: new Date().toLocaleString('pt-BR') }
        ]
    }
});

console.log('✅ Relatório HTML gerado com sucesso!');
console.log('📊 Acesse: cucumber-reports/index.html');