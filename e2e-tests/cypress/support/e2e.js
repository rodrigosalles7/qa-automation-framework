// Import commands.js
import './commands';

// Configure Cypress
Cypress.on('uncaught:exception', (err, runnable) => {
    // Log o erro para debug
    console.error('🔴 Uncaught Exception:', err.message);
    console.error('Stack:', err.stack);
    // Retorna false para não falhar o teste
    return false;
});

// Reset state before each test
beforeEach(function () {
    // Limpa cookies e localStorage para cada teste
    cy.clearCookies();
    cy.clearLocalStorage();

    console.log(`\n📝 Iniciando: ${this.currentTest.title}`);
});

// Take screenshot on test failure
afterEach(function () {
    if (this.currentTest.state === 'failed') {
        const testName = this.currentTest.title.replace(/\s/g, '_');
        console.log(`\n❌ Teste falhou: ${this.currentTest.title}`);

        // Tira screenshot do estado de falha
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