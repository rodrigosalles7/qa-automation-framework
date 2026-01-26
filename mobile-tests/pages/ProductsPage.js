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
    isDisplayed() {
        MobileHelpers.waitForElement(this.productsTitle, 10000);
        return this.productsTitle.isDisplayed();
    }

    /**
     * Verifica o título da página
     */
    verifyPageTitle() {
        const title = MobileHelpers.getElementText(this.productsTitle);
        console.log(`📋 Título da página: ${title}`);
        return title === 'PRODUCTS';
    }

    /**
     * Abre o menu lateral
     */
    openMenu() {
        MobileHelpers.clickElement(this.menuButton);
        console.log(`📱 Menu aberto`);
        MobileHelpers.wait(1000);
    }

    /**
     * Abre o carrinho
     */
    openCart() {
        MobileHelpers.clickElement(this.cartButton);
        console.log(`🛒 Carrinho aberto`);
    }

    /**
     * Faz logout do app
     */
    logout() {
        this.openMenu();
        MobileHelpers.waitForElement(this.logoutButton);
        MobileHelpers.clickElement(this.logoutButton);
        console.log(`👋 Logout realizado`);
    }

    /**
     * Conta quantos produtos estão visíveis
     */
    getProductCount() {
        const products = this.productItems;
        return products.length;
    }

    /**
     * Verifica se há produtos na página
     */
    hasProducts() {
        const count = this.getProductCount();
        console.log(`📦 Produtos encontrados: ${count}`);
        return count > 0;
    }

    /**
     * Seleciona um produto específico pelo índice
     */
    selectProductByIndex(index = 0) {
        const products = this.productItems;
        if (products.length > index) {
            MobileHelpers.clickElement(products[index]);
            console.log(`🔍 Produto ${index} selecionado`);
        } else {
            throw new Error(`Produto com índice ${index} não encontrado`);
        }
    }

    /**
     * Seleciona o primeiro produto
     */
    selectFirstProduct() {
        this.selectProductByIndex(0);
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
                console.log(`🛒 Itens no carrinho: ${count}`);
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
        console.log(`🔽 Filtro aberto`);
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

        console.log(`✅ Tela de produtos verificada:
            - Título visível: ${titleVisible}
            - Produtos disponíveis: ${hasProducts}
            - Menu visível: ${menuVisible}`);

        return titleVisible && hasProducts && menuVisible;
    }
}

module.exports = new ProductsPage();