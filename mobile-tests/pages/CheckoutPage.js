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
    async isCheckoutInformationDisplayed() {
        try {
            await this.fullNameField.waitForDisplayed({ timeout: 5000 });
            return await this.fullNameField.isDisplayed();
        } catch (error) {
            return false;
        }
    }

    /**
     * Preenche o campo de nome
     */
    async fillFullName(fullName) {
        await this.fullNameField.waitForDisplayed({ timeout: 10000 });
        await this.fullNameField.clearValue();
        await this.fullNameField.setValue(fullName);
        console.log(`✏️ Nome preenchido: ${fullName}`);
    }

    /**
     * Preenche o campo de sobrenome
     */
    async fillLastName(lastName) {
        await this.lastNameField.waitForDisplayed({ timeout: 10000 });
        await this.lastNameField.clearValue();
        await this.lastNameField.setValue(lastName);
        console.log(`✏️ Sobrenome preenchido: ${lastName}`);
    }

    /**
     * Preenche o campo de CEP
     */
    async fillZipCode(zipCode) {
        await this.zipCodeField.waitForDisplayed({ timeout: 10000 });
        await this.zipCodeField.clearValue();
        await this.zipCodeField.setValue(zipCode);
        console.log(`✏️ CEP preenchido: ${zipCode}`);
    }

    /**
     * Preenche todos os campos do formulário
     */
    async fillCheckoutForm(fullName, lastName, zipCode) {
        console.log(`📝 Preenchendo formulário de checkout...`);
        await this.fillFullName(fullName);
        await this.fillLastName(lastName);
        await this.fillZipCode(zipCode);
        if (await browser.isKeyboardShown()) {
            await browser.hideKeyboard();
        }
    }

    /**
     * Clica no botão Continue
     */
    async clickContinue() {
        if (await browser.isKeyboardShown()) {
            await browser.hideKeyboard();
        }
        await browser.pause(500);
        await this.continueButton.waitForDisplayed({ timeout: 10000 });
        await this.continueButton.click();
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
    async isErrorMessageDisplayed() {
        try {
            await this.errorMessageText.waitForDisplayed({ timeout: 3000 });
            return await this.errorMessageText.isDisplayed();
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
    async isCheckoutOverviewDisplayed() {
        try {
            await this.checkoutTitle.waitForDisplayed({ timeout: 5000 });
            return await this.checkoutTitle.isDisplayed();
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
    async clickFinish() {
        // Scroll down para garantir que o botão FINISH está visível
        await browser.execute('mobile: scrollGesture', {
            left: 100,
            top: 1000,
            width: 900,
            height: 1000,
            direction: 'down',
            percent: 3.0
        });
        await browser.pause(1000);

        await this.finishButton.waitForDisplayed({ timeout: 10000 });
        await this.finishButton.click();
        console.log(`✅ Finalizando compra...`);
    }

    // Ações - Checkout Complete

    /**
     * Verifica se está na tela de conclusão
     */
    async isCheckoutCompleteDisplayed() {
        try {
            await this.completeHeader.waitForDisplayed({ timeout: 10000 });
            return await this.completeHeader.isDisplayed();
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