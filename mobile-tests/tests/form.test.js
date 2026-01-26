const { expect } = require('chai');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CheckoutPage = require('../pages/CheckoutPage');
const config = require('../config/appium.config');

describe('Form Mobile Tests - Checkout Flow', () => {

    before(() => {
        // Login antes de todos os testes
        console.log('🔐 Fazendo login antes dos testes de formulário...');
        LoginPage.login(
            config.testUsers.standard.username,
            config.testUsers.standard.password
        );
        browser.pause(2000);
        expect(ProductsPage.isDisplayed()).to.be.true;
    });

    beforeEach(() => {
        // Garante que está na tela de produtos antes de cada teste
        try {
            if (!ProductsPage.isDisplayed()) {
                browser.back();
                browser.pause(1000);
            }
        } catch (error) {
            // Se não conseguir voltar, faz login novamente
            LoginPage.login(
                config.testUsers.standard.username,
                config.testUsers.standard.password
            );
            browser.pause(2000);
        }
    });

    afterEach(function () {
        // Captura screenshot em caso de falha
        if (this.currentTest.state === 'failed') {
            CheckoutPage.takeScreenshot(`form-failed-${Date.now()}`);
        }
    });

    describe('Testes Positivos de Formulário de Checkout', () => {

        it('Deve preencher formulário de checkout com dados válidos e finalizar compra', () => {
            // Adiciona produto ao carrinho
            console.log('🛒 Adicionando produto ao carrinho...');
            ProductsPage.selectFirstProduct();
            browser.pause(1500);

            // Adiciona ao carrinho
            const addToCartButton = $('~test-ADD TO CART');
            addToCartButton.waitForDisplayed({ timeout: 5000 });
            addToCartButton.click();
            console.log('✅ Produto adicionado ao carrinho');

            browser.pause(1000);

            // Volta para produtos
            browser.back();
            browser.pause(1000);

            // Vai para o carrinho
            ProductsPage.openCart();
            browser.pause(1500);

            // Clica em Checkout
            const checkoutButton = $('~test-CHECKOUT');
            checkoutButton.waitForDisplayed({ timeout: 5000 });
            checkoutButton.click();
            console.log('➡️ Navegou para checkout');

            browser.pause(1500);

            // Verifica se está na tela de checkout
            expect(CheckoutPage.isCheckoutInformationDisplayed()).to.be.true;

            // Preenche o formulário com dados válidos
            CheckoutPage.fillCheckoutForm(
                config.testData.validForm.fullName,
                'Silva',
                config.testData.validForm.zipCode
            );

            browser.pause(1000);

            // Tira screenshot do formulário preenchido
            CheckoutPage.takeScreenshot('formulario-preenchido');

            // Clica em Continue
            CheckoutPage.clickContinue();
            browser.pause(2000);

            // Verifica que navegou para overview
            expect(CheckoutPage.isCheckoutOverviewDisplayed()).to.be.true;
            console.log('✅ Navegou para tela de overview');

            // Valida elementos do overview
            const itemTotal = CheckoutPage.getItemTotal();
            expect(itemTotal).to.be.greaterThan(0);

            const tax = CheckoutPage.getTax();
            expect(tax).to.be.greaterThan(0);

            const total = CheckoutPage.getTotal();
            expect(total).to.be.greaterThan(0);

            // Verifica cálculo
            const calculationCorrect = CheckoutPage.verifyTotalCalculation();
            expect(calculationCorrect).to.be.true;

            // Scroll para o botão finish
            CheckoutPage.scrollToButton();
            browser.pause(500);

            // Finaliza a compra
            CheckoutPage.clickFinish();
            browser.pause(3000);

            // Verifica tela de conclusão
            expect(CheckoutPage.isCheckoutCompleteDisplayed()).to.be.true;

            const checkoutComplete = CheckoutPage.verifyCheckoutComplete();
            expect(checkoutComplete).to.be.true;

            console.log('✅ Compra finalizada com sucesso!');

            // Tira screenshot da conclusão
            CheckoutPage.takeScreenshot('checkout-completo');
        });

        it('Deve validar todos os elementos do formulário de checkout', () => {
            // Adiciona produto
            ProductsPage.selectFirstProduct();
            browser.pause(1500);

            const addToCartButton = $('~test-ADD TO CART');
            addToCartButton.waitForDisplayed({ timeout: 5000 });
            addToCartButton.click();
            browser.pause(1000);

            browser.back();
            browser.pause(1000);

            // Vai para checkout
            ProductsPage.openCart();
            browser.pause(1500);

            const checkoutButton = $('~test-CHECKOUT');
            checkoutButton.click();
            browser.pause(1500);

            // Valida elementos do formulário
            expect(CheckoutPage.fullNameField.isDisplayed()).to.be.true;
            expect(CheckoutPage.lastNameField.isDisplayed()).to.be.true;
            expect(CheckoutPage.zipCodeField.isDisplayed()).to.be.true;
            expect(CheckoutPage.continueButton.isDisplayed()).to.be.true;
            expect(CheckoutPage.cancelButton.isDisplayed()).to.be.true;

            console.log('✅ Todos os elementos do formulário estão visíveis');

            // Preenche campos individualmente
            CheckoutPage.fillFullName('Maria');
            expect(CheckoutPage.fullNameField.getText()).to.include('Maria');

            CheckoutPage.fillLastName('Santos');
            expect(CheckoutPage.lastNameField.getText()).to.include('Santos');

            CheckoutPage.fillZipCode('54321');
            expect(CheckoutPage.zipCodeField.getText()).to.include('54321');

            console.log('✅ Campos validados individualmente com sucesso');
        });

        it('Deve permitir cancelar o checkout e voltar ao carrinho', () => {
            // Adiciona produto
            ProductsPage.selectFirstProduct();
            browser.pause(1500);

            const addToCartButton = $('~test-ADD TO CART');
            addToCartButton.click();
            browser.pause(1000);

            browser.back();
            browser.pause(1000);

            // Vai para checkout
            ProductsPage.openCart();
            browser.pause(1500);

            const checkoutButton = $('~test-CHECKOUT');
            checkoutButton.click();
            browser.pause(1500);

            // Preenche parte do formulário
            CheckoutPage.fillFullName('Test');

            // Cancela
            CheckoutPage.clickCancel();
            browser.pause(1500);

            // Verifica que voltou para o carrinho
            const cartTitle = $('~test-CART');
            expect(cartTitle.isDisplayed()).to.be.true;

            console.log('✅ Checkout cancelado com sucesso');
        });
    });

    describe('Testes Negativos de Formulário de Checkout', () => {

        it('Não deve permitir continuar sem preencher o nome', () => {
            // Adiciona produto e vai para checkout
            ProductsPage.selectFirstProduct();
            browser.pause(1500);

            const addToCartButton = $('~test-ADD TO CART');
            addToCartButton.click();
            browser.pause(1000);

            browser.back();
            browser.pause(1000);

            ProductsPage.openCart();
            browser.pause(1500);

            const checkoutButton = $('~test-CHECKOUT');
            checkoutButton.click();
            browser.pause(1500);

            // Preenche apenas sobrenome e CEP
            CheckoutPage.fillLastName('Silva');
            CheckoutPage.fillZipCode('12345');

            // Tenta continuar
            CheckoutPage.clickContinue();
            browser.pause(1500);

            // Verifica mensagem de erro
            expect(CheckoutPage.isErrorMessageDisplayed()).to.be.true;

            const errorText = CheckoutPage.getErrorMessageText();
            expect(errorText).to.include('First Name is required');

            console.log('✅ Erro de nome vazio validado com sucesso');
        });

        it('Não deve permitir continuar sem preencher o sobrenome', () => {
            // Adiciona produto e vai para checkout
            ProductsPage.selectFirstProduct();
            browser.pause(1500);

            const addToCartButton = $('~test-ADD TO CART');
            addToCartButton.click();
            browser.pause(1000);

            browser.back();
            browser.pause(1000);

            ProductsPage.openCart();
            browser.pause(1500);

            const checkoutButton = $('~test-CHECKOUT');
            checkoutButton.click();
            browser.pause(1500);

            // Preenche apenas nome e CEP
            CheckoutPage.fillFullName('João');
            CheckoutPage.fillZipCode('12345');

            // Tenta continuar
            CheckoutPage.clickContinue();
            browser.pause(1500);

            // Verifica mensagem de erro
            expect(CheckoutPage.isErrorMessageDisplayed()).to.be.true;

            const errorText = CheckoutPage.getErrorMessageText();
            expect(errorText).to.include('Last Name is required');

            console.log('✅ Erro de sobrenome vazio validado com sucesso');
        });

        it('Não deve permitir continuar sem preencher o CEP', () => {
            // Adiciona produto e vai para checkout
            ProductsPage.selectFirstProduct();
            browser.pause(1500);

            const addToCartButton = $('~test-ADD TO CART');
            addToCartButton.click();
            browser.pause(1000);

            browser.back();
            browser.pause(1000);

            ProductsPage.openCart();
            browser.pause(1500);

            const checkoutButton = $('~test-CHECKOUT');
            checkoutButton.click();
            browser.pause(1500);

            // Preenche apenas nome e sobrenome
            CheckoutPage.fillFullName('João');
            CheckoutPage.fillLastName('Silva');

            // Tenta continuar
            CheckoutPage.clickContinue();
            browser.pause(1500);

            // Verifica mensagem de erro
            expect(CheckoutPage.isErrorMessageDisplayed()).to.be.true;

            const errorText = CheckoutPage.getErrorMessageText();
            expect(errorText).to.include('Zip/Postal Code is required');

            console.log('✅ Erro de CEP vazio validado com sucesso');
        });

        it('Não deve permitir continuar com todos os campos vazios', () => {
            // Adiciona produto e vai para checkout
            ProductsPage.selectFirstProduct();
            browser.pause(1500);

            const addToCartButton = $('~test-ADD TO CART');
            addToCartButton.click();
            browser.pause(1000);

            browser.back();
            browser.pause(1000);

            ProductsPage.openCart();
            browser.pause(1500);

            const checkoutButton = $('~test-CHECKOUT');
            checkoutButton.click();
            browser.pause(1500);

            // Tenta continuar sem preencher nada
            CheckoutPage.clickContinue();
            browser.pause(1500);

            // Verifica mensagem de erro
            expect(CheckoutPage.isErrorMessageDisplayed()).to.be.true;

            const errorText = CheckoutPage.getErrorMessageText();
            expect(errorText).to.include('First Name is required');

            console.log('✅ Erro de campos vazios validado com sucesso');
        });
    });

    describe('Testes de Validação de Dados do Formulário', () => {

        it('Deve limpar campos do formulário corretamente', () => {
            // Adiciona produto e vai para checkout
            ProductsPage.selectFirstProduct();
            browser.pause(1500);

            const addToCartButton = $('~test-ADD TO CART');
            addToCartButton.click();
            browser.pause(1000);

            browser.back();
            browser.pause(1000);

            ProductsPage.openCart();
            browser.pause(1500);

            const checkoutButton = $('~test-CHECKOUT');
            checkoutButton.click();
            browser.pause(1500);

            // Preenche campos
            CheckoutPage.fillFullName('Test');
            CheckoutPage.fillLastName('User');
            CheckoutPage.fillZipCode('12345');

            // Limpa campos
            CheckoutPage.clearForm();

            // Verifica que os campos estão vazios
            expect(CheckoutPage.fullNameField.getText()).to.equal('');
            expect(CheckoutPage.lastNameField.getText()).to.equal('');
            expect(CheckoutPage.zipCodeField.getText()).to.equal('');

            console.log('✅ Campos limpos com sucesso');
        });

        it('Deve aceitar diferentes formatos de CEP', () => {
            // Adiciona produto e vai para checkout
            ProductsPage.selectFirstProduct();
            browser.pause(1500);

            const addToCartButton = $('~test-ADD TO CART');
            addToCartButton.click();
            browser.pause(1000);

            browser.back();
            browser.pause(1000);

            ProductsPage.openCart();
            browser.pause(1500);

            const checkoutButton = $('~test-CHECKOUT');
            checkoutButton.click();
            browser.pause(1500);

            // Testa diferentes formatos
            const zipFormats = ['12345', '12345-678', 'ABC123'];

            zipFormats.forEach(zip => {
                CheckoutPage.fillFullName('Test');
                CheckoutPage.fillLastName('User');
                CheckoutPage.fillZipCode(zip);

                const zipValue = CheckoutPage.zipCodeField.getText();
                expect(zipValue).to.include(zip);

                CheckoutPage.clearForm();
                console.log(`✅ CEP ${zip} aceito`);
            });
        });
    });
});