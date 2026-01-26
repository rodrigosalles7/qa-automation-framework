const { expect } = require('chai');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const config = require('../config/appium.config');

describe('Task 1 - Login and Navigation', () => {

    beforeEach(() => {
        browser.pause(2000);
    });

    afterEach(async function () {
        if (this.currentTest.state === 'failed') {
            const timestamp = Date.now();
            await browser.saveScreenshot(`./screenshots/login-failed-${timestamp}.png`);
        }
    });

    it('Should login, navigate to products and validate elements', async () => {
        const isLoginDisplayed = await LoginPage.isDisplayed();
        expect(isLoginDisplayed, 'Login screen should be visible').to.be.true;

        await LoginPage.login(
            config.testUsers.standard.username,
            config.testUsers.standard.password
        );
        await browser.pause(2000);

        const isProductsDisplayed = await ProductsPage.isDisplayed();
        expect(isProductsDisplayed, 'Should navigate to products screen').to.be.true;


        const hasCorrectTitle = await ProductsPage.verifyPageTitle();
        expect(hasCorrectTitle, 'Title should be "PRODUCTS"').to.be.true;

        const hasProducts = await ProductsPage.hasProducts();
        expect(hasProducts, 'Should have products on screen').to.be.true;
        const productCount = await ProductsPage.getProductCount();

        expect(await ProductsPage.cartButton.isDisplayed(), 'Cart button should be visible').to.be.true;

        expect(await ProductsPage.menuButton.isDisplayed(), 'Menu button should be visible').to.be.true;

        await ProductsPage.logout();

    });

    it('Should validate error message with invalid credentials', async () => {
        const isLoginDisplayed = await LoginPage.isDisplayed();
        expect(isLoginDisplayed, 'Login screen should be visible').to.be.true;

        await LoginPage.login(
            config.testUsers.invalid.username,
            config.testUsers.invalid.password
        );
        await browser.pause(1000);

        const hasError = await LoginPage.isErrorMessageDisplayed();
        expect(hasError, 'Should display error message').to.be.true;

        const errorText = await LoginPage.getErrorMessageText();
        expect(errorText).to.include('not match');
    });
});
