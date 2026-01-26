const { expect } = require('chai');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const config = require('../config/appium.config');

describe('Tarefa 1 - Login e Navegação', () => {

    beforeEach(() => {
        browser.pause(2000);
    });

    afterEach(async function () {
        if (this.currentTest.state === 'failed') {
            const timestamp = Date.now();
            await browser.saveScreenshot(`./screenshots/login-failed-${timestamp}.png`);
        }

        // Se passou do login, fazer logout para voltar à tela inicial
        // try {
        //     const isOnProductsPage = await ProductsPage.productsTitle.isDisplayed();
        //     if (isOnProductsPage) {
        //         console.log('🔄 Fazendo logout para próximo teste...');
        //         await ProductsPage.logout();
        //     }
        // } catch (e) {
        //     // Se não está na tela de produtos, não faz nada
        // }
    });

    it('Deve fazer login, navegar para produtos e validar elementos', async () => {
        console.log('📱 Iniciando Tarefa 1: Login e Navegação\n');

        console.log('1️⃣ Validando tela de login...');
        const isLoginDisplayed = await LoginPage.isDisplayed();
        expect(isLoginDisplayed, 'Tela de login deve estar visível').to.be.true;
        console.log('   ✅ Tela de login confirmada\n');

        console.log('2️⃣ Realizando login...');
        await LoginPage.login(
            config.testUsers.standard.username,
            config.testUsers.standard.password
        );
        await browser.pause(2000);
        console.log('   ✅ Login executado\n');

        console.log('3️⃣ Validando navegação para tela de produtos...');
        const isProductsDisplayed = await ProductsPage.isDisplayed();
        expect(isProductsDisplayed, 'Deve navegar para tela de produtos').to.be.true;
        console.log('   ✅ Navegou com sucesso para produtos\n');

        console.log('4️⃣ Validando elementos da tela...');

        const hasCorrectTitle = await ProductsPage.verifyPageTitle();
        expect(hasCorrectTitle, 'Título deve ser "PRODUCTS"').to.be.true;
        console.log('   ✅ Título "PRODUCTS" validado');

        const hasProducts = await ProductsPage.hasProducts();
        expect(hasProducts, 'Deve haver produtos na tela').to.be.true;
        const productCount = await ProductsPage.getProductCount();
        console.log(`   ✅ ${productCount} produtos encontrados`);

        expect(await ProductsPage.cartButton.isDisplayed(), 'Botão carrinho deve estar visível').to.be.true;
        console.log('   ✅ Botão de carrinho validado');

        expect(await ProductsPage.menuButton.isDisplayed(), 'Botão menu deve estar visível').to.be.true;
        console.log('   ✅ Botão de menu validado\n');

        await ProductsPage.logout();


        console.log('✅ TAREFA 1 CONCLUÍDA COM SUCESSO!\n');
    });

    it('Deve validar mensagem de erro com credenciais inválidas', async () => {
        console.log('📱 Teste adicional: Login com credenciais inválidas\n');

        const isLoginDisplayed = await LoginPage.isDisplayed();
        expect(isLoginDisplayed, 'Tela de login deve estar visível').to.be.true;

        await LoginPage.login(
            config.testUsers.invalid.username,
            config.testUsers.invalid.password
        );
        await browser.pause(1000);

        const hasError = await LoginPage.isErrorMessageDisplayed();
        expect(hasError, 'Deve exibir mensagem de erro').to.be.true;

        const errorText = await LoginPage.getErrorMessageText();
        expect(errorText).to.include('not match');
        console.log('   ✅ Mensagem de erro validada corretamente\n');
    });
});
