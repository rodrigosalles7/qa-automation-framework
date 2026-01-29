const report = require('multiple-cucumber-html-reporter');
const fs = require('fs');
const path = require('path');
const { ENV_CONFIG } = require('./config/env.config');

const cucumberJsonPath = path.join(__dirname, ENV_CONFIG.report.jsonDir, 'cucumber-report.json');

if (!fs.existsSync(cucumberJsonPath)) {
    console.error('❌ File cucumber-report.json not found!');
    console.log('Run the tests first: npm test');
    process.exit(1);
}

report.generate({
    jsonDir: ENV_CONFIG.report.jsonDir,
    reportPath: ENV_CONFIG.report.reportPath,
    reportName: ENV_CONFIG.report.reportName,
    pageTitle: ENV_CONFIG.report.pageTitle,
    displayDuration: true,
    displayReportTime: true,
    theme: ENV_CONFIG.report.theme,
    scenarioScreenshot: true,
    showScenariosSummary: true,
    showFeaturesSummary: true,

    metadata: {
        browser: {
            name: ENV_CONFIG.browser.name,
            version: 'latest'
        },
        device: 'Local Machine',
        platform: {
            name: process.platform,
            version: process.version
        }
    },
    customData: {
        title: 'Project Information',
        data: [
            { label: 'Project', value: ENV_CONFIG.report.projectName },
            { label: 'Release', value: ENV_CONFIG.report.projectVersion },
            { label: 'Environment', value: ENV_CONFIG.current.toUpperCase() },
            { label: 'Executed at', value: new Date().toLocaleString('en-US') }
        ]
    }
});

console.log('✅ HTML report generated successfully!');
console.log(`📊 Open: ${ENV_CONFIG.report.reportPath}/index.html`);