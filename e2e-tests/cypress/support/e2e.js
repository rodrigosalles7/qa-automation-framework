// Import commands.js
import './commands';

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
        console.log(`\n❌ Teste falhou: ${this.currentTest.title}`);

        cy.screenshot(`failed-${testName}`, { overwrite: true }).then(
            () => {
                console.log('✅ Screenshot capturado com sucesso');
            },
            (err) => {
                console.log('⚠️ Não foi possível capturar screenshot:', err.message);
            }
        );
    } else if (this.currentTest.state === 'passed') {
        console.log(`\n✅ Teste passou: ${this.currentTest.title}`);
    } else {
        console.log(`\n⏭️ Teste pulado: ${this.currentTest.title}`);
    }
});