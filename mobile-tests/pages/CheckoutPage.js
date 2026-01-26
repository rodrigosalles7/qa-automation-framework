const MobileHelpers = require('../utils/helpers');

/**
 * Page Object Model para as telas de Checkout
 */
class CheckoutPage {
    // Seletores - Checkout Information
    get fullNameField() {
        return $('~test-First Name');
    }

    get lastNameField() {
        return $('~test-Last Name');
    }

    get zipCodeField() {
        return $('~test-Zip/Postal Code');
    }

    get continueButton() {
        return $('~test-CONTINUE');
    }

    get cancelButton() {
        return $('~test-CANCEL');
    }

    get errorMessage() {
        return $('~test-Error message');
    }

    get errorMessageText() {
        return $('//android.view.ViewGroup[@content-desc="test-Error message"]/android.widget.TextView');
    }

    // Seletores - Checkout Overview
    get checkoutTitle() {
        return $('~test-CHECKOUT: OVERVIEW');
    }

    get finishButton() {
        return $('~test-FINISH');
    }

    get itemTotal() {
        return $('~test-Item total');
    }

    get tax() {
        return $('~test-Tax');
    }

    get total() {
        return $('~test-Total');
    }

    // Seletores - Checkout Complete
    get completeHeader() {
        return $('~test-CHECKOUT: COMPLETE!');
    }

    get thankYouMessage() {
        return $('//*[@text="THANK YOU FOR YOU ORDER"]');
    }

    get backHomeButton() {
        return $('~test-BACK HOME');
    }

    // Ações - Checkout Information

    /**
     * Verifica se está na tela de informações do checkout
     */
    isCheckoutInformationDisplayed() {
        try {
            MobileHelpers.waitForElement(this.fullNameField, 5000);
            return this.fullNameField.isDisplayed();
        } catch (error) {
            return false;
        }
    }

    /**
     * Preenche o campo de nome
     */
    fillFullName(fullName) {
        MobileHelpers.fillField(this.fullNameField, fullName);
        console.log(`✏️ Nome preenchido: ${fullName}`);
    }

    /**
     * Preenche o campo de sobrenome
     */
    fillLastName(lastName) {
        MobileHelpers.fillField(this.lastNameField, lastName);
        console.log(`✏️ Sobrenome preenchido: ${lastName}`);
    }

    /**
     * Preenche o campo de CEP
     */
    fillZipCode(zipCode) {
        MobileHelpers.fillField(this.zipCodeField, zipCode);
        console.log(`✏️ CEP preenchido: ${zipCode}`);
    }

    /**
     * Preenche todos os campos do formulário
     */
    fillCheckoutForm(fullName, lastName, zipCode) {
        console.log(`📝 Preenchendo formulário de checkout...`);
        this.fillFullName(fullName);
        this.fillLastName(lastName);
        this.fillZipCode(zipCode);
        MobileHelpers.hideKeyboard();
    }

    /**
     * Clica no botão Continue
     */
    clickContinue() {
        MobileHelpers.hideKeyboard();
        MobileHelpers.wait(500);
        MobileHelpers.clickElement(this.continueButton);
        console.log(`➡️ Botão Continue clicado`);
    }

    /**
     * Clica no botão Cancel
     */
    clickCancel() {
        MobileHelpers.clickElement(this.cancelButton);
        console.log(`❌ Checkout cancelado`);
    }

    /**
     * Verifica se há mensagem de erro
     */
    isErrorMessageDisplayed() {
        try {
            MobileHelpers.waitForElement(this.errorMessageText, 3000);
            return this.errorMessageText.isDisplayed();
        } catch (error) {
            return false;
        }
    }

    /**
     * Obtém o texto da mensagem de erro
     */
    getErrorMessageText() {
        MobileHelpers.waitForElement(this.errorMessageText);
        const errorText = this.errorMessageText.getText();
        console.log(`❌ Erro no checkout: ${errorText}`);
        return errorText;
    }

    /**
     * Verifica mensagem de erro específica
     */
    verifyErrorMessage(expectedText) {
        const actualText = this.getErrorMessageText();
        return actualText.includes(expectedText);
    }

    // Ações - Checkout Overview

    /**
     * Verifica se está na tela de overview
     */
    isCheckoutOverviewDisplayed() {
        try {
            MobileHelpers.waitForElement(this.checkoutTitle, 5000);
            return this.checkoutTitle.isDisplayed();
        } catch (error) {
            return false;
        }
    }

    /**
     * Obtém o valor do subtotal
     */
    getItemTotal() {
        const text = MobileHelpers.getElementText(this.itemTotal);
        const value = text.replace('Item total: $', '').trim();
        console.log(`💰 Subtotal: $${value}`);
        return parseFloat(value);
    }

    /**
     * Obtém o valor do imposto
     */
    getTax() {
        const text = MobileHelpers.getElementText(this.tax);
        const value = text.replace('Tax: $', '').trim();
        console.log(`💰 Imposto: $${value}`);
        return parseFloat(value);
    }

    /**
     * Obtém o valor total
     */
    getTotal() {
        const text = MobileHelpers.getElementText(this.total);
        const value = text.replace('Total: $', '').trim();
        console.log(`💰 Total: $${value}`);
        return parseFloat(value);
    }

    /**
     * Verifica se o cálculo do total está correto
     */
    verifyTotalCalculation() {
        const itemTotal = this.getItemTotal();
        const tax = this.getTax();
        const total = this.getTotal();
        const expectedTotal = itemTotal + tax;

        const isCorrect = Math.abs(total - expectedTotal) < 0.01;
        console.log(`🧮 Verificação de cálculo:
            - Subtotal: $${itemTotal}
            - Imposto: $${tax}
            - Total Esperado: $${expectedTotal}
            - Total Atual: $${total}
            - Correto: ${isCorrect}`);

        return isCorrect;
    }

    /**
     * Clica no botão Finish
     */
    clickFinish() {
        MobileHelpers.scrollToElement(this.finishButton);
        MobileHelpers.clickElement(this.finishButton);
        console.log(`✅ Finalizando compra...`);
    }

    // Ações - Checkout Complete

    /**
     * Verifica se está na tela de conclusão
     */
    isCheckoutCompleteDisplayed() {
        try {
            MobileHelpers.waitForElement(this.completeHeader, 10000);
            return this.completeHeader.isDisplayed();
        } catch (error) {
            return false;
        }
    }

    /**
     * Verifica mensagem de agradecimento
     */
    isThankYouMessageDisplayed() {
        try {
            return this.thankYouMessage.isDisplayed();
        } catch (error) {
            // Texto pode variar, vamos verificar de outra forma
            return this.completeHeader.isDisplayed();
        }
    }

    /**
     * Clica no botão Back Home
     */
    clickBackHome() {
        MobileHelpers.clickElement(this.backHomeButton);
        console.log(`🏠 Voltando para home...`);
    }

    /**
     * Verifica conclusão do checkout completo
     */
    verifyCheckoutComplete() {
        const headerVisible = this.completeHeader.isDisplayed();
        const backHomeVisible = this.backHomeButton.isDisplayed();

        console.log(`✅ Checkout completo verificado:
            - Header visível: ${headerVisible}
            - Botão Back Home visível: ${backHomeVisible}`);

        return headerVisible && backHomeVisible;
    }

    /**
     * Tira screenshot da tela de checkout
     */
    takeScreenshot(name = 'checkout-page') {
        return MobileHelpers.takeScreenshot(name);
    }

    /**
     * Limpa todos os campos do formulário
     */
    clearForm() {
        this.fullNameField.clearValue();
        this.lastNameField.clearValue();
        this.zipCodeField.clearValue();
        console.log(`🧹 Formulário limpo`);
    }

    /**
     * Scroll para o botão de continue/finish
     */
    scrollToButton() {
        MobileHelpers.scrollDown(0.3);
    }
}

module.exports = new CheckoutPage();