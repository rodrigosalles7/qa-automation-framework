import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
const LoginPage = require('../../pages/LoginPage');
const ProductsPage = require('../../pages/ProductsPage');
const CheckoutPage = require('../../pages/CheckoutPage');

// Given Steps
Given('that I am logged in to the system as {string}', (username) => {
    LoginPage.visit();
    LoginPage.login(username, 'secret_sauce');
    ProductsPage.verifyPageIsDisplayed();
});

// When Steps
When('I add the product {string} to the cart', (productName) => {
    ProductsPage.addProductToCart(productName);
});

When('I remove the product {string} from the cart', (productName) => {
    ProductsPage.removeProductFromCart(productName);
});

When('I go to the cart', () => {
    ProductsPage.goToCart();
    CheckoutPage.verifyCartPage();
});

When('I click the {string} button', (buttonName) => {
    switch (buttonName) {
        case 'Checkout':
            CheckoutPage.clickCheckout();
            break;
        case 'Continue':
            CheckoutPage.clickContinue();
            break;
        case 'Finish':
            CheckoutPage.clickFinish();
            break;
        case 'Cancel':
            CheckoutPage.clickCancel();
            break;
        default:
            throw new Error(`Button ${buttonName} not recognized`);
    }
});

When('I fill in the checkout data:', (dataTable) => {
    const data = dataTable.rowsHash();
    CheckoutPage.fillCheckoutInformation(
        data.firstName,
        data.lastName,
        data.postalCode
    );
});

// Then Steps
Then('the cart badge should show {string}', (expectedCount) => {
    ProductsPage.verifyCartBadge(expectedCount);
});

Then('the cart badge should not be visible', () => {
    ProductsPage.verifyCartBadge('0');
});

Then('the product button should change to {string}', (expectedText) => {
    // Verify any product button
    cy.get('.inventory_item button').first().should('contain', expectedText);
});

Then('I should see {string} products in the cart', (expectedCount) => {
    CheckoutPage.verifyCartItemsCount(expectedCount);
});

Then('I should be on the order review page', () => {
    CheckoutPage.verifyCheckoutOverviewPage();
});

Then('I should see the order summary', () => {
    CheckoutPage.verifyOrderSummary();
});

Then('I should see the success message {string}', (expectedMessage) => {
    CheckoutPage.verifySuccessMessage(expectedMessage);
});

Then('I should see the order confirmation', () => {
    CheckoutPage.verifyOrderConfirmation();
});

Then('I should see the item price', () => {
    CheckoutPage.verifyItemPrice();
});

Then('I should see the tax amount', () => {
    CheckoutPage.verifyTax();
});

Then('I should see the correct total amount', () => {
    CheckoutPage.verifyTotalIsCorrect();
});

Then('the {string} button should be visible', (buttonName) => {
    if (buttonName === 'Checkout') {
        CheckoutPage.verifyCheckoutButtonIsVisible();
    }
});

Then('I should be on the cart page', () => {
    CheckoutPage.verifyCartPage();
});

Then('the product list should be empty', () => {
    CheckoutPage.verifyCartItemsCount('0');
});