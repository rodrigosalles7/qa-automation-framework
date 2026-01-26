// Configure Cypress
Cypress.on('uncaught:exception', (err, runnable) => {
    console.error('Uncaught Exception:', err.message);
    console.error('Stack:', err.stack);
    return false;
});

beforeEach(function () {
    cy.clearCookies();
    cy.clearLocalStorage();
});

afterEach(function () {
    if (this.currentTest.state === 'failed') {
        const testName = this.currentTest.title.replace(/\s/g, '_');
        console.log(`\n❌ Test failed: ${this.currentTest.title}`);

        cy.screenshot(`failed-${testName}`, { overwrite: true }).then(
            () => {
                console.log('✅ Screenshot captured successfully');
            },
            (err) => {
                console.log('⚠️ Could not capture screenshot:', err.message);
            }
        );
    } else if (this.currentTest.state === 'passed') {
        console.log(`\n✅ Test passed: ${this.currentTest.title}`);
    } else {
        console.log(`\n⏭️ Test skipped: ${this.currentTest.title}`);
    }
});