const ProductsPageLocators = require('../locators/ProductsPage.locators');

class ProductsPage {
    verifyPageIsDisplayed() {
        cy.url().should('include', '/inventory.html');
        cy.get(ProductsPageLocators.pageTitle).should('be.visible').should('have.text', 'Products');
        cy.get(ProductsPageLocators.productsList).should('have.length.greaterThan', 0);
    }

    addProductToCart(productName) {
        cy.contains(ProductsPageLocators.productsList, productName)
            .find('button')
            .should('contain', 'Add to cart')
            .click();
    }

    removeProductFromCart(productName) {
        cy.contains(ProductsPageLocators.productsList, productName)
            .find('button')
            .should('contain', 'Remove')
            .click();
    }

    verifyCartBadge(expectedCount) {
        if (expectedCount === '0' || !expectedCount) {
            cy.get(ProductsPageLocators.shoppingCartBadge).should('not.exist');
        } else {
            cy.get(ProductsPageLocators.shoppingCartBadge).should('be.visible');
            cy.get(ProductsPageLocators.shoppingCartBadge).should('have.text', expectedCount);
        }
    }

    goToCart() {
        cy.get(ProductsPageLocators.shoppingCartLink).click();
    }
}

module.exports = new ProductsPage();