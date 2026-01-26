/**
 * Page Object Model para as páginas de Checkout
 */
const CheckoutPageLocators = require('../locators/CheckoutPage.locators');

class CheckoutPage {
    // Ações - Cart Page
    verifyCartPage() {
        cy.url().should('include', '/cart.html');
    }

    verifyCartItemsCount(expectedCount) {
        if (expectedCount === '0' || expectedCount === 0) {
            cy.get(CheckoutPageLocators.cartItems).should('have.length', 0);
        } else {
            cy.get(CheckoutPageLocators.cartItems).should('have.length', parseInt(expectedCount));
        }
    }

    clickCheckout() {
        cy.get(CheckoutPageLocators.checkoutButton).should('be.visible').click();
    }

    clickContinueShopping() {
        cy.get(CheckoutPageLocators.continueShoppingButton).click();
    }

    removeItemFromCart(itemName) {
        cy.contains(CheckoutPageLocators.cartItems, itemName)
            .find('button')
            .click();
    }

    verifyCheckoutButtonIsVisible() {
        cy.get(CheckoutPageLocators.checkoutButton).should('be.visible');
    }

    // Ações - Checkout Information Page
    verifyCheckoutInformationPage() {
        cy.url().should('include', '/checkout-step-one.html');
        cy.get(CheckoutPageLocators.firstNameInput).should('be.visible');
    }

    fillCheckoutInformation(firstName, lastName, postalCode) {
        if (firstName !== undefined && firstName !== null) {
            cy.get(CheckoutPageLocators.firstNameInput).clear();
            if (firstName) {
                cy.get(CheckoutPageLocators.firstNameInput).type(firstName);
            }
        }

        if (lastName !== undefined && lastName !== null) {
            cy.get(CheckoutPageLocators.lastNameInput).clear();
            if (lastName) {
                cy.get(CheckoutPageLocators.lastNameInput).type(lastName);
            }
        }

        if (postalCode !== undefined && postalCode !== null) {
            cy.get(CheckoutPageLocators.postalCodeInput).clear();
            if (postalCode) {
                cy.get(CheckoutPageLocators.postalCodeInput).type(postalCode);
            }
        }
    }

    clickContinue() {
        cy.get(CheckoutPageLocators.continueButton).click();
    }

    clickCancel() {
        cy.get(CheckoutPageLocators.cancelButton).click();
    }

    verifyErrorMessage(expectedMessage) {
        cy.get(CheckoutPageLocators.errorMessage).should('be.visible');
        cy.get(CheckoutPageLocators.errorMessage).should('contain.text', expectedMessage);
    }

    // Ações - Checkout Overview Page
    verifyCheckoutOverviewPage() {
        cy.url().should('include', '/checkout-step-two.html');
        cy.get(CheckoutPageLocators.itemTotal).should('be.visible');
    }

    verifyOrderSummary() {
        cy.get(CheckoutPageLocators.itemTotal).should('be.visible');
        cy.get(CheckoutPageLocators.tax).should('be.visible');
        cy.get(CheckoutPageLocators.total).should('be.visible');
    }

    verifyItemPrice() {
        cy.get(CheckoutPageLocators.itemTotal).should('be.visible');
        cy.get(CheckoutPageLocators.itemTotal).invoke('text').should('match', /Item total: \$[\d.]+/);
    }

    verifyTax() {
        cy.get(CheckoutPageLocators.tax).should('be.visible');
        cy.get(CheckoutPageLocators.tax).invoke('text').should('match', /Tax: \$[\d.]+/);
    }

    verifyTotalIsCorrect() {
        // Extrai os valores e valida se o total está correto
        cy.get(CheckoutPageLocators.itemTotal).invoke('text').then((itemText) => {
            const itemValue = parseFloat(itemText.replace('Item total: $', ''));

            cy.get(CheckoutPageLocators.tax).invoke('text').then((taxText) => {
                const taxValue = parseFloat(taxText.replace('Tax: $', ''));

                cy.get(CheckoutPageLocators.total).invoke('text').then((totalText) => {
                    const totalValue = parseFloat(totalText.replace('Total: $', ''));
                    const expectedTotal = itemValue + taxValue;

                    expect(totalValue).to.equal(expectedTotal);
                });
            });
        });
    }

    clickFinish() {
        cy.get(CheckoutPageLocators.finishButton).click();
    }

    // Ações - Checkout Complete Page
    verifyCheckoutCompletePage() {
        cy.url().should('include', '/checkout-complete.html');
        cy.get(CheckoutPageLocators.completeHeader).should('be.visible');
    }

    verifySuccessMessage(expectedMessage) {
        cy.get(CheckoutPageLocators.completeHeader).should('contain.text', expectedMessage);
    }

    verifyOrderConfirmation() {
        cy.get(CheckoutPageLocators.completeHeader).should('be.visible');
        cy.get(CheckoutPageLocators.completeText).should('be.visible');
        cy.get(CheckoutPageLocators.backHomeButton).should('be.visible');
    }

    clickBackHome() {
        cy.get(CheckoutPageLocators.backHomeButton).click();
    }
}

module.exports = new CheckoutPage();