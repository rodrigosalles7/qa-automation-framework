const MobileHelpers = require('../utils/helpers');

/**
 * Page Object Model for the Products screen
 */
class ProductsPage {
    // Selectors
    get productsTitle() {
        return $('~test-PRODUCTS');
    }

    get menuButton() {
        return $('~test-Menu');
    }

    get cartButton() {
        return $('~test-Cart');
    }

    get cartBadge() {
        return $('~test-Cart Badge');
    }

    get productsContainer() {
        return $('//*[@content-desc="test-PRODUCTS"]');
    }

    get filterButton() {
        return $('~test-Modal Selector Button');
    }

    get logoutButton() {
        return $('~test-LOGOUT');
    }

    // Specific products
    get backpackProduct() {
        return $('~test-Item');
    }

    get productItems() {
        return $$('~test-Item');
    }

    // Actions

    /**
     * Checks if the products page is visible
     */
    async isDisplayed() {
        await this.productsTitle.waitForDisplayed({ timeout: 10000 });
        return await this.productsTitle.isDisplayed();
    }

    /**
     * Verifies the page title
     */
    async verifyPageTitle() {
        await this.productsTitle.waitForDisplayed({ timeout: 10000 });
        // The test-PRODUCTS element uses content-desc, not text
        const isDisplayed = await this.productsTitle.isDisplayed();
        return isDisplayed;
    }

    /**
     * Opens the side menu
     */
    async openMenu() {
        await this.menuButton.waitForDisplayed({ timeout: 10000 });
        await this.menuButton.click();
        await browser.pause(1000);
    }

    /**
     * Opens the cart
     */
    async openCart() {
        await this.cartButton.waitForDisplayed({ timeout: 10000 });
        await this.cartButton.click();
    }

    /**
     * Logs out of the app
     */
    async logout() {
        await this.openMenu();
        await this.logoutButton.waitForDisplayed({ timeout: 10000 });
        await this.logoutButton.click();
        await browser.pause(2000);
    }

    /**
     * Counts how many products are visible
     */
    async getProductCount() {
        const products = await this.productItems;
        return products.length;
    }

    /**
     * Checks if there are products on the page
     */
    async hasProducts() {
        const count = await this.getProductCount();
        return count > 0;
    }

    /**
     * Selects a specific product by index
     */
    async selectProductByIndex(index = 0) {
        const products = await this.productItems;
        if (products.length > index) {
            await products[index].waitForDisplayed({ timeout: 10000 });
            await products[index].click();
        } else {
            throw new Error(`Product with index ${index} not found`);
        }
    }

    /**
     * Selects the first product
     */
    async selectFirstProduct() {
        await this.selectProductByIndex(0);
    }

    /**
     * Scrolls to a specific product
     */
    scrollToProduct(productName) {
        return MobileHelpers.scrollToElementAndroid(productName);
    }

    /**
     * Checks the cart badge
     */
    getCartBadgeCount() {
        try {
            if (this.cartBadge.isDisplayed()) {
                const count = this.cartBadge.getText();
                return parseInt(count);
            }
            return 0;
        } catch (error) {
            return 0;
        }
    }

    /**
     * Checks if the cart is empty
     */
    isCartEmpty() {
        return this.getCartBadgeCount() === 0;
    }

    /**
     * Opens the sort filter
     */
    openFilter() {
        MobileHelpers.clickElement(this.filterButton);
    }

    /**
     * Takes a screenshot of the products screen
     */
    takeScreenshot(name = 'products-page') {
        return MobileHelpers.takeScreenshot(name);
    }

    /**
     * Scrolls down in the product list
     */
    scrollDown() {
        MobileHelpers.scrollDown();
    }

    /**
     * Checks if on the products screen by verifying multiple elements
     */
    verifyProductsScreen() {
        const titleVisible = this.productsTitle.isDisplayed();
        const hasProducts = this.hasProducts();
        const menuVisible = this.menuButton.isDisplayed();

        return titleVisible && hasProducts && menuVisible;
    }
}

module.exports = new ProductsPage();