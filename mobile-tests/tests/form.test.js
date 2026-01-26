const { expect } = require('chai');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CheckoutPage = require('../pages/CheckoutPage');
const config = require('../config/appium.config');

describe('Task 2 - Form Filling', () => {

    before(async () => {
        await LoginPage.login(
            config.testUsers.standard.username,
            config.testUsers.standard.password
        );
        await browser.pause(1000);
        const onProducts = await ProductsPage.isDisplayed();
        expect(onProducts, 'Should be on products screen after initial login').to.be.true;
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

    it('Should add product, fill checkout form and complete purchase', async () => {
        await ProductsPage.selectFirstProduct();
        await browser.pause(1500);

        await driver.execute('mobile: scrollGesture', {
            left: 100,
            top: 1000,
            width: 900,
            height: 1000,
            direction: 'down',
            percent: 1.0
        });
        await browser.pause(1000);

        const addToCartButton = await $('~test-ADD TO CART');
        await addToCartButton.waitForDisplayed({ timeout: 5000 });
        await addToCartButton.click();

        await browser.back();
        await browser.pause(1000);

        await ProductsPage.openCart();
        await browser.pause(1500);

        const cartTitle = await $('~test-Cart');
        expect(await cartTitle.isDisplayed(), 'Should be on cart screen').to.be.true;

        const checkoutButton = await $('~test-CHECKOUT');
        await checkoutButton.click();
        await browser.pause(1500);

        expect(await CheckoutPage.isCheckoutInformationDisplayed(), 'Form should be visible').to.be.true;

        const checkoutData = {
            firstName: 'John',
            lastName: 'Smith',
            zipCode: '12345'
        };

        await CheckoutPage.fillCheckoutForm(
            checkoutData.firstName,
            checkoutData.lastName,
            checkoutData.zipCode
        );

        await CheckoutPage.clickContinue();
        await browser.pause(2000);

        const isOverviewDisplayed = await CheckoutPage.isCheckoutOverviewDisplayed();
        expect(isOverviewDisplayed, 'Should be on overview screen').to.be.true;

        await CheckoutPage.clickFinish();
        await browser.pause(2000);

        const isComplete = await CheckoutPage.isCheckoutCompleteDisplayed();
        expect(isComplete, 'Should display completion screen').to.be.true;

        await ProductsPage.logout();
    });

    it('Should validate required form fields', async () => {

        await ProductsPage.selectFirstProduct();
        await browser.pause(1500);

        await driver.execute('mobile: scrollGesture', {
            left: 100,
            top: 1000,
            width: 900,
            height: 1000,
            direction: 'down',
            percent: 1.0
        });
        await browser.pause(1000);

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
        expect(hasError, 'Should display error message').to.be.true;
    });
});
