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
    });

    it('Deve fazer login, navegar para produtos e validar elementos', async () => {
        const isLoginDisplayed = await LoginPage.isDisplayed();
        expect(isLoginDisplayed, 'Tela de login deve estar visível').to.be.true;

        await LoginPage.login(
            config.testUsers.standard.username,
            config.testUsers.standard.password
        );
        await browser.pause(2000);

        const isProductsDisplayed = await ProductsPage.isDisplayed();
        expect(isProductsDisplayed, 'Deve navegar para tela de produtos').to.be.true;


        const hasCorrectTitle = await ProductsPage.verifyPageTitle();
        expect(hasCorrectTitle, 'Título deve ser "PRODUCTS"').to.be.true;

        const hasProducts = await ProductsPage.hasProducts();
        expect(hasProducts, 'Deve haver produtos na tela').to.be.true;
        const productCount = await ProductsPage.getProductCount();

        expect(await ProductsPage.cartButton.isDisplayed(), 'Botão carrinho deve estar visível').to.be.true;

        expect(await ProductsPage.menuButton.isDisplayed(), 'Botão menu deve estar visível').to.be.true;

        await ProductsPage.logout();

    });

    it('Deve validar mensagem de erro com credenciais inválidas', async () => {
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
    });
});
