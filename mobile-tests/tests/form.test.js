const { expect } = require('chai');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CheckoutPage = require('../pages/CheckoutPage');
const config = require('../config/appium.config');

describe('Tarefa 2 - Preenchimento de Formulário', () => {

    before(async () => {
        console.log('🔐 Realizando login inicial...');
        await LoginPage.login(
            config.testUsers.standard.username,
            config.testUsers.standard.password
        );
        await browser.pause(2000);
        const onProducts = await ProductsPage.isDisplayed();
        expect(onProducts, 'Deve estar na tela de produtos após login inicial').to.be.true;
        console.log('   ✅ Login realizado\n');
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

    it('Deve adicionar produto, preencher formulário de checkout e finalizar compra', async () => {
        console.log('📱 Iniciando Tarefa 2: Preenchimento de Formulário\n');

        console.log('1️⃣ Adicionando produto ao carrinho...');
        await ProductsPage.selectFirstProduct();
        await browser.pause(1500);

        const addToCartButton = await $('~test-ADD TO CART');
        await addToCartButton.waitForDisplayed({ timeout: 5000 });
        await addToCartButton.click();
        console.log('   ✅ Produto adicionado ao carrinho');

        await browser.back();
        await browser.pause(1000);
        console.log('   ✅ Retornou para lista de produtos\n');

        console.log('2️⃣ Abrindo carrinho...');
        await ProductsPage.openCart();
        await browser.pause(1500);

        const cartTitle = await $('~test-Cart');
        expect(await cartTitle.isDisplayed(), 'Deve estar na tela do carrinho').to.be.true;
        console.log('   ✅ Carrinho aberto\n');

        console.log('3️⃣ Iniciando checkout...');
        const checkoutButton = await $('~test-CHECKOUT');
        await checkoutButton.click();
        await browser.pause(1500);
        console.log('   ✅ Navegou para tela de checkout\n');

        console.log('4️⃣ Preenchendo formulário de checkout...');
        expect(await CheckoutPage.isCheckoutInformationDisplayed(), 'Formulário deve estar visível').to.be.true;

        const dadosCheckout = {
            nome: 'João Silva',
            sobrenome: 'Santos',
            cep: '12345-678'
        };

        await CheckoutPage.fillCheckoutForm(
            dadosCheckout.nome,
            dadosCheckout.sobrenome,
            dadosCheckout.cep
        );
        console.log('   ✅ Todos os campos preenchidos\n');

        console.log('5️⃣ Enviando formulário...');
        await CheckoutPage.clickContinue();
        await browser.pause(2000);
        console.log('   ✅ Formulário enviado\n');

        console.log('6️⃣ Validando tela de resumo...');
        const isOverviewDisplayed = await CheckoutPage.isCheckoutOverviewDisplayed();
        expect(isOverviewDisplayed, 'Deve estar na tela de overview').to.be.true;
        console.log('   ✅ Tela de resumo confirmada\n');

        console.log('7️⃣ Finalizando compra...');
        await CheckoutPage.clickFinish();
        await browser.pause(2000);
        console.log('   ✅ Compra finalizada\n');

        console.log('8️⃣ Validando conclusão da compra...');
        const isComplete = await CheckoutPage.isCheckoutCompleteDisplayed();
        expect(isComplete, 'Deve exibir tela de conclusão').to.be.true;
        console.log('   ✅ Compra concluída com sucesso!\n');

        await ProductsPage.logout();
        console.log('✅ TAREFA 2 CONCLUÍDA COM SUCESSO!\n');
    });

    it('Deve validar campos obrigatórios do formulário', async () => {
        console.log('📱 Teste adicional: Validação de campos obrigatórios\n');

        await ProductsPage.selectFirstProduct();
        await browser.pause(1500);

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

        console.log('   ⚠️ Tentando enviar formulário vazio...');
        await CheckoutPage.clickContinue();
        await browser.pause(1000);

        const hasError = await CheckoutPage.isErrorMessageDisplayed();
        expect(hasError, 'Deve exibir mensagem de erro').to.be.true;
        console.log('   ✅ Validação de campos obrigatórios funcionando\n');
    });
});
