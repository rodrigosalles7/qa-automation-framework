import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
const LoginPage = require('../../pages/LoginPage');
const ProductsPage = require('../../pages/ProductsPage');

// Given Steps
Given('that I am on the login page', () => {
    LoginPage.visit();
    LoginPage.verifyLoginPageIsDisplayed();
});

// When Steps
When('I fill the username field with {string}', (username) => {
    LoginPage.fillUsername(username);
});

When('I fill the password field with {string}', (password) => {
    LoginPage.fillPassword(password);
});

When('I click the login button', () => {
    LoginPage.clickLogin();
});

When('I click on the cart icon', () => {
    ProductsPage.goToCart();
});

// Then Steps
Then('I should be redirected to the products page', () => {
    ProductsPage.verifyPageIsDisplayed();
});

Then('I should see the title {string}', (expectedTitle) => {
    ProductsPage.verifyPageTitle(expectedTitle);
});

Then('I should see the error message {string}', (expectedMessage) => {
    LoginPage.verifyErrorMessage(expectedMessage);
});