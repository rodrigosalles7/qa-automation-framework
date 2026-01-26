const { expect } = require('chai');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const config = require('../config/appium.config');

describe('Login Mobile Tests - Sauce Labs Demo App', () => {

    beforeEach(() => {
        // Aguarda a tela de login estar pronta
        browser.pause(2000);
    });

    afterEach(function () {
        // Captura screenshot em caso de falha
        if (this.currentTest.state === 'failed') {
            LoginPage.takeScreenshot(`login-failed-${Date.now()}`);
        }
    });

    describe('Testes Positivos de Login', () => {

        it('Deve fazer login com credenciais válidas e navegar para produtos', () => {
            // Verifica se está na tela de login
            const isLoginDisplayed = LoginPage.isDisplayed();
            expect(isLoginDisplayed).to.be.true;

            // Realiza o login
            LoginPage.login(
                config.testUsers.standard.username,
                config.testUsers.standard.password
            );

            // Aguarda navegação
            browser.pause(2000);

            // Verifica se navegou para a tela de produtos
            const isProductsDisplayed = ProductsPage.isDisplayed();
            expect(isProductsDisplayed).to.be.true;

            // Verifica o título da página
            const hasCorrectTitle = ProductsPage.verifyPageTitle();
            expect(hasCorrectTitle).to.be.true;

            // Verifica se há produtos na tela
            const hasProducts = ProductsPage.hasProducts();
            expect(hasProducts).to.be.true;

            console.log('✅ Login realizado com sucesso e navegou para produtos');
        });

        it('Deve fazer login e validar elementos da tela de produtos', () => {
            // Login
            LoginPage.login(
                config.testUsers.standard.username,
                config.testUsers.standard.password
            );

            browser.pause(2000);

            // Valida múltiplos elementos da tela de produtos
            const productsScreenValid = ProductsPage.verifyProductsScreen();
            expect(productsScreenValid).to.be.true;

            // Verifica o menu
            ProductsPage.openMenu();
            browser.pause(1000);

            // Verifica se o botão de logout está visível
            const logoutVisible = ProductsPage.logoutButton.isDisplayed();
            expect(logoutVisible).to.be.true;

            console.log('✅ Elementos da tela de produtos validados com sucesso');
        });

        it('Deve fazer login, navegar por telas e validar botões', () => {
            // Login
            LoginPage.login(
                config.testUsers.standard.username,
                config.testUsers.standard.password
            );

            browser.pause(2000);

            // Verifica tela de produtos
            expect(ProductsPage.isDisplayed()).to.be.true;

            // Abre o carrinho
            ProductsPage.openCart();
            browser.pause(1500);

            // Verifica que o carrinho está vazio
            const cartBadge = ProductsPage.getCartBadgeCount();
            expect(cartBadge).to.equal(0);

            // Volta para produtos (back button do Android)
            browser.back();
            browser.pause(1000);

            // Verifica que voltou para produtos
            expect(ProductsPage.isDisplayed()).to.be.true;

            // Seleciona primeiro produto
            ProductsPage.selectFirstProduct();
            browser.pause(2000);

            // Verifica que navegou para detalhes do produto
            // O app deve mostrar detalhes do produto
            const productDetailsVisible = $('~test-Description').isDisplayed();
            expect(productDetailsVisible).to.be.true;

            console.log('✅ Navegação entre telas validada com sucesso');
        });

        it('Deve validar mensagem e botão específico após login', () => {
            // Login
            LoginPage.login(
                config.testUsers.standard.username,
                config.testUsers.standard.password
            );

            browser.pause(2000);

            // Verifica elementos específicos
            expect(ProductsPage.productsTitle.isDisplayed()).to.be.true;
            expect(ProductsPage.menuButton.isDisplayed()).to.be.true;
            expect(ProductsPage.cartButton.isDisplayed()).to.be.true;

            // Valida texto do título
            const titleText = ProductsPage.productsTitle.getText();
            expect(titleText).to.equal('PRODUCTS');

            console.log('✅ Mensagens e botões validados com sucesso');
        });
    });

    describe('Testes Negativos de Login', () => {

        it('Não deve fazer login com senha incorreta', () => {
            // Verifica tela de login
            expect(LoginPage.isDisplayed()).to.be.true;

            // Tenta fazer login com senha incorreta
            LoginPage.login(
                config.testUsers.standard.username,
                'senha_incorreta'
            );

            browser.pause(1500);

            // Verifica se apareceu mensagem de erro
            const hasError = LoginPage.isErrorMessageDisplayed();
            expect(hasError).to.be.true;

            // Verifica o texto do erro
            const errorText = LoginPage.getErrorMessageText();
            expect(errorText).to.include('Username and password do not match');

            // Verifica que ainda está na tela de login
            expect(LoginPage.isDisplayed()).to.be.true;

            console.log('✅ Erro de senha incorreta validado com sucesso');
        });

        it('Não deve fazer login com usuário bloqueado', () => {
            // Tenta fazer login com usuário bloqueado
            LoginPage.login(
                config.testUsers.locked.username,
                config.testUsers.locked.password
            );

            browser.pause(1500);

            // Verifica mensagem de erro
            const hasError = LoginPage.isErrorMessageDisplayed();
            expect(hasError).to.be.true;

            const errorText = LoginPage.getErrorMessageText();
            expect(errorText).to.include('locked out');

            console.log('✅ Erro de usuário bloqueado validado com sucesso');
        });

        it('Não deve fazer login com campos vazios', () => {
            // Tenta fazer login sem preencher campos
            LoginPage.login('', '');

            browser.pause(1500);

            // Verifica mensagem de erro
            const hasError = LoginPage.isErrorMessageDisplayed();
            expect(hasError).to.be.true;

            const errorText = LoginPage.getErrorMessageText();
            expect(errorText).to.include('Username is required');

            console.log('✅ Erro de campos vazios validado com sucesso');
        });

        it('Não deve fazer login com usuário vazio', () => {
            LoginPage.fillPassword(config.testUsers.standard.password);
            LoginPage.clickLoginButton();

            browser.pause(1500);

            const hasError = LoginPage.isErrorMessageDisplayed();
            expect(hasError).to.be.true;

            const errorText = LoginPage.getErrorMessageText();
            expect(errorText).to.include('Username is required');

            console.log('✅ Erro de usuário vazio validado com sucesso');
        });

        it('Não deve fazer login com senha vazia', () => {
            LoginPage.fillUsername(config.testUsers.standard.username);
            LoginPage.clickLoginButton();

            browser.pause(1500);

            const hasError = LoginPage.isErrorMessageDisplayed();
            expect(hasError).to.be.true;

            const errorText = LoginPage.getErrorMessageText();
            expect(errorText).to.include('Password is required');

            console.log('✅ Erro de senha vazia validado com sucesso');
        });

        it('Não deve fazer login com credenciais inválidas', () => {
            LoginPage.login(
                config.testUsers.invalid.username,
                config.testUsers.invalid.password
            );

            browser.pause(1500);

            const hasError = LoginPage.isErrorMessageDisplayed();
            expect(hasError).to.be.true;

            const errorText = LoginPage.getErrorMessageText();
            expect(errorText).to.include('Username and password do not match');

            console.log('✅ Erro de credenciais inválidas validado com sucesso');
        });
    });

    describe('Testes de Funcionalidade da Tela de Login', () => {

        it('Deve validar que o botão de login está habilitado', () => {
            expect(LoginPage.isDisplayed()).to.be.true;

            const isEnabled = LoginPage.isLoginButtonEnabled();
            expect(isEnabled).to.be.true;

            console.log('✅ Botão de login está habilitado');
        });

        it('Deve limpar os campos de login corretamente', () => {
            LoginPage.fillUsername('teste');
            LoginPage.fillPassword('senha');

            LoginPage.clearFields();

            const isEmpty = LoginPage.areFieldsEmpty();
            expect(isEmpty).to.be.true;

            console.log('✅ Campos limpos com sucesso');
        });
    });
});