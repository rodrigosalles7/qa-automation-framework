const MobileHelpers = require('../utils/helpers');

/**
 * Page Object Model para a tela de Produtos
 */
class ProductsPage {
    // Seletores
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

    // Produtos específicos
    get backpackProduct() {
        return $('~test-Item');
    }

    get productItems() {
        return $$('~test-Item');
    }

    // Ações

    /**
     * Verifica se a página de produtos está visível
     */
    async isDisplayed() {
        await this.productsTitle.waitForDisplayed({ timeout: 10000 });
        return await this.productsTitle.isDisplayed();
    }

    /**
     * Verifica o título da página
     */
    async verifyPageTitle() {
        await this.productsTitle.waitForDisplayed({ timeout: 10000 });
        // O elemento test-PRODUCTS usa content-desc, não text
        const isDisplayed = await this.productsTitle.isDisplayed();
        return isDisplayed;
    }

    /**
     * Abre o menu lateral
     */
    async openMenu() {
        await this.menuButton.waitForDisplayed({ timeout: 10000 });
        await this.menuButton.click();
        await browser.pause(1000);
    }

    /**
     * Abre o carrinho
     */
    async openCart() {
        await this.cartButton.waitForDisplayed({ timeout: 10000 });
        await this.cartButton.click();
    }

    /**
     * Faz logout do app
     */
    async logout() {
        await this.openMenu();
        await this.logoutButton.waitForDisplayed({ timeout: 10000 });
        await this.logoutButton.click();
        await browser.pause(2000);
    }

    /**
     * Conta quantos produtos estão visíveis
     */
    async getProductCount() {
        const products = await this.productItems;
        return products.length;
    }

    /**
     * Verifica se há produtos na página
     */
    async hasProducts() {
        const count = await this.getProductCount();
        return count > 0;
    }

    /**
     * Seleciona um produto específico pelo índice
     */
    async selectProductByIndex(index = 0) {
        const products = await this.productItems;
        if (products.length > index) {
            await products[index].waitForDisplayed({ timeout: 10000 });
            await products[index].click();
        } else {
            throw new Error(`Produto com índice ${index} não encontrado`);
        }
    }

    /**
     * Seleciona o primeiro produto
     */
    async selectFirstProduct() {
        await this.selectProductByIndex(0);
    }

    /**
     * Scroll até um produto específico
     */
    scrollToProduct(productName) {
        return MobileHelpers.scrollToElementAndroid(productName);
    }

    /**
     * Verifica o badge do carrinho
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
     * Verifica se o carrinho está vazio
     */
    isCartEmpty() {
        return this.getCartBadgeCount() === 0;
    }

    /**
     * Abre o filtro de ordenação
     */
    openFilter() {
        MobileHelpers.clickElement(this.filterButton);
    }

    /**
     * Tira screenshot da tela de produtos
     */
    takeScreenshot(name = 'products-page') {
        return MobileHelpers.takeScreenshot(name);
    }

    /**
     * Scroll para baixo na lista de produtos
     */
    scrollDown() {
        MobileHelpers.scrollDown();
    }

    /**
     * Verifica se está na tela de produtos verificando múltiplos elementos
     */
    verifyProductsScreen() {
        const titleVisible = this.productsTitle.isDisplayed();
        const hasProducts = this.hasProducts();
        const menuVisible = this.menuButton.isDisplayed();

        return titleVisible && hasProducts && menuVisible;
    }
}

module.exports = new ProductsPage();