/**
 * Page Object Model para a página de Login
 */
const LoginPageLocators = require('../locators/LoginPage.locators');

class LoginPage {

    // Ações
    visit() {
        cy.visit('/');
        cy.url().should('include', 'saucedemo.com');
    }

    fillUsername(username) {
        cy.get(LoginPageLocators.usernameInput).clear();
        if (username) {
            cy.get(LoginPageLocators.usernameInput).type(username);
        }
    }

    fillPassword(password) {
        cy.get(LoginPageLocators.passwordInput).clear();
        if (password) {
            cy.get(LoginPageLocators.passwordInput).type(password);
        }
    }

    clickLogin() {
        cy.get(LoginPageLocators.loginButton).click();
    }

    login(username, password) {
        this.fillUsername(username);
        this.fillPassword(password);
        this.clickLogin();
    }

    // Validações
    verifyErrorMessage(expectedMessage) {
        cy.get(LoginPageLocators.errorMessage).should('be.visible');
        cy.get(LoginPageLocators.errorMessage).should('contain.text', expectedMessage);
    }

    verifyLoginPageIsDisplayed() {
        cy.get(LoginPageLocators.usernameInput).should('be.visible');
        cy.get(LoginPageLocators.passwordInput).should('be.visible');
        cy.get(LoginPageLocators.loginButton).should('be.visible');
    }
}

module.exports = new LoginPage();