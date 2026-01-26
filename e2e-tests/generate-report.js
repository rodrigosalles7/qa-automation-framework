const report = require('multiple-cucumber-html-reporter');
const fs = require('fs');
const path = require('path');

const cucumberJsonPath = path.join(__dirname, 'cucumber-reports', 'cucumber-report.json');

if (!fs.existsSync(cucumberJsonPath)) {
    console.error('❌ File cucumber-report.json not found!');
    console.log('Run the tests first: npm test');
    process.exit(1);
}

report.generate({
    jsonDir: './cucumber-reports',
    reportPath: './cucumber-reports',
    reportName: 'E2E Test Report - Sauce Demo',
    pageTitle: 'E2E Test Report',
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
        title: 'Project Information',
        data: [
            { label: 'Project', value: 'QA Automation Framework' },
            { label: 'Release', value: '1.0.0' },
            { label: 'Environment', value: 'Test' },
            { label: 'Executed at', value: new Date().toLocaleString('en-US') }
        ]
    }
});

console.log('✅ HTML report generated successfully!');
console.log('📊 Open: cucumber-reports/index.html');