/**
 * Page Object Model para a página de Produtos
 */
const ProductsPageLocators = require('../locators/ProductsPage.locators');

class ProductsPage {
    // Ações
    verifyPageTitle(expectedTitle) {
        cy.get(ProductsPageLocators.pageTitle).should('be.visible');
        cy.get(ProductsPageLocators.pageTitle).should('have.text', expectedTitle);
    }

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

    verifyProductButtonText(productName, expectedText) {
        cy.contains(ProductsPageLocators.productsList, productName)
            .find('button')
            .should('contain', expectedText);
    }

    goToCart() {
        cy.get(ProductsPageLocators.shoppingCartLink).click();
    }

    logout() {
        cy.get(ProductsPageLocators.menuButton).click();
        cy.get(ProductsPageLocators.logoutLink).should('be.visible').click();
    }

    getProductPrice(productName) {
        return cy.contains(ProductsPageLocators.productsList, productName)
            .find(ProductsPageLocators.inventoryItemPrice)
            .invoke('text');
    }

    getProductCount() {
        return cy.get(ProductsPageLocators.productsList).its('length');
    }

    sortProducts(sortOption) {
        cy.get(ProductsPageLocators.productSortContainer).select(sortOption);
    }

    verifyProductsAreSorted(sortOption) {
        // Implementar validação de ordenação conforme necessário
        cy.get(ProductsPageLocators.productSortContainer)
            .should('have.value', sortOption);
    }
}

module.exports = new ProductsPage();