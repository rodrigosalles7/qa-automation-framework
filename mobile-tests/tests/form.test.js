const { expect } = require('chai');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CheckoutPage = require('../pages/CheckoutPage');
const config = require('../config/appium.config');

describe('Tarefa 2 - Preenchimento de Formulário', () => {

    before(async () => {
        await LoginPage.login(
            config.testUsers.standard.username,
            config.testUsers.standard.password
        );
        await browser.pause(2000);
        const onProducts = await ProductsPage.isDisplayed();
        expect(onProducts, 'Deve estar na tela de produtos após login inicial').to.be.true;
    });

    beforeEach(async () => {
        try {
            if (!await ProductsPage.isDisplayed()) {
                await browser.back();
                await browser.pause(1000);
            }
        } catch (error) {
            await LoginPage.login(
                config.testUsers.standard.username,
                config.testUsers.standard.password
            );
            await browser.pause(2000);
        }
    });

    afterEach(async function () {
        if (this.currentTest.state === 'failed') {
            const timestamp = Date.now();
            await browser.saveScreenshot(`./screenshots/form-failed-${timestamp}.png`);
        }
    });

    it('Deve adicionar produto, preencher formulário de checkout e finalizar compra', async () => {
        await ProductsPage.selectFirstProduct();
        await browser.pause(1500);

        const addToCartButton = await $('~test-ADD TO CART');
        await addToCartButton.waitForDisplayed({ timeout: 5000 });
        await addToCartButton.click();

        await browser.back();
        await browser.pause(1000);

        await ProductsPage.openCart();
        await browser.pause(1500);

        const cartTitle = await $('~test-Cart');
        expect(await cartTitle.isDisplayed(), 'Deve estar na tela do carrinho').to.be.true;

        const checkoutButton = await $('~test-CHECKOUT');
        await checkoutButton.click();
        await browser.pause(1500);

        expect(await CheckoutPage.isCheckoutInformationDisplayed(), 'Formulário deve estar visível').to.be.true;

        const dadosCheckout = {
            nome: 'João Silva',
            sobrenome: 'Santos',
            cep: '12345-678'
        };

        await CheckoutPage.fillCheckoutForm(
            dadosCheckout.nome,
            dadosCheckout.sobrenome,
            dadosCheckout.cep
        );

        await CheckoutPage.clickContinue();
        await browser.pause(2000);

        const isOverviewDisplayed = await CheckoutPage.isCheckoutOverviewDisplayed();
        expect(isOverviewDisplayed, 'Deve estar na tela de overview').to.be.true;

        await CheckoutPage.clickFinish();
        await browser.pause(2000);

        const isComplete = await CheckoutPage.isCheckoutCompleteDisplayed();
        expect(isComplete, 'Deve exibir tela de conclusão').to.be.true;

        await ProductsPage.logout();
    });

    it('Deve validar campos obrigatórios do formulário', async () => {

        await ProductsPage.selectFirstProduct();
        await browser.pause(1500);

        const addToCartButton = await $('~test-ADD TO CART');
        await addToCartButton.waitForDisplayed();
        await addToCartButton.click();
        await browser.back();
        await browser.pause(1000);

        await ProductsPage.openCart();
        await browser.pause(1500);

        const checkoutButton = await $('~test-CHECKOUT');
        await checkoutButton.click();
        await browser.pause(1500);

        await CheckoutPage.clickContinue();
        await browser.pause(1000);

        const hasError = await CheckoutPage.isErrorMessageDisplayed();
        expect(hasError, 'Deve exibir mensagem de erro').to.be.true;
    });
});
