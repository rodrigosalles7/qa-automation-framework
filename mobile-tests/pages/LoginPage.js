const MobileHelpers = require('../utils/helpers');

/**
 * Page Object Model para a tela de Login
 */
class LoginPage {
    // Seletores usando acessibilidade ID e XPath
    get usernameField() {
        return $('~test-Username');
    }

    get passwordField() {
        return $('~test-Password');
    }

    get loginButton() {
        return $('~test-LOGIN');
    }

    get errorMessage() {
        // Mensagem de erro pode aparecer em diferentes formatos
        return $('//*[@content-desc="test-Error message"]');
    }

    get errorMessageText() {
        return $('//android.view.ViewGroup[@content-desc="test-Error message"]/android.widget.TextView');
    }

    get loginContainer() {
        return $('~test-Login');
    }

    // Ações

    /**
     * Verifica se a página de login está visível
     */
    async isDisplayed() {
        await this.loginContainer.waitForDisplayed({ timeout: 10000 });
        return await this.loginContainer.isDisplayed();
    }

    /**
     * Preenche o campo de usuário
     */
    async fillUsername(username) {
        await this.usernameField.waitForDisplayed({ timeout: 10000 });
        await this.usernameField.clearValue();
        await this.usernameField.setValue(username);
        console.log(`✏️ Username preenchido: ${username}`);
    }

    /**
     * Preenche o campo de senha
     */
    async fillPassword(password) {
        await this.passwordField.waitForDisplayed({ timeout: 10000 });
        await this.passwordField.clearValue();
        await this.passwordField.setValue(password);
        console.log(`✏️ Password preenchido`);
    }

    /**
     * Clica no botão de login
     */
    async clickLoginButton() {
        try {
            const isKeyboardShown = await browser.isKeyboardShown();
            if (isKeyboardShown) {
                await browser.hideKeyboard();
            }
        } catch (e) {
            // Teclado pode não estar visível
        }
        await this.loginButton.waitForDisplayed({ timeout: 10000 });
        await this.loginButton.click();
        console.log(`🖱️ Botão de login clicado`);
    }

    /**
     * Realiza o login completo
     */
    async login(username, password) {
        console.log(`🔐 Fazendo login com usuário: ${username}`);
        await this.fillUsername(username);
        await this.fillPassword(password);
        await this.clickLoginButton();
    }

    /**
     * Verifica se a mensagem de erro está visível
     */
    async isErrorMessageDisplayed() {
        try {
            await this.errorMessage.waitForDisplayed({ timeout: 5000 });
            return await this.errorMessage.isDisplayed();
        } catch (error) {
            return false;
        }
    }

    /**
     * Obtém o texto da mensagem de erro
     */
    async getErrorMessageText() {
        await this.errorMessageText.waitForDisplayed({ timeout: 5000 });
        const errorText = await this.errorMessageText.getText();
        console.log(`❌ Mensagem de erro: ${errorText}`);
        return errorText;
    }

    /**
     * Verifica se contém texto de erro específico
     */
    verifyErrorMessage(expectedText) {
        const actualText = this.getErrorMessageText();
        return actualText.includes(expectedText);
    }

    /**
     * Limpa os campos de login
     */
    clearFields() {
        this.usernameField.clearValue();
        this.passwordField.clearValue();
        console.log(`🧹 Campos limpos`);
    }

    /**
     * Verifica se os campos estão vazios
     */
    areFieldsEmpty() {
        const usernameValue = this.usernameField.getText();
        const passwordValue = this.passwordField.getText();
        return usernameValue === '' && passwordValue === '';
    }

    /**
     * Verifica se o botão de login está habilitado
     */
    isLoginButtonEnabled() {
        return this.loginButton.isEnabled();
    }

    /**
     * Tira screenshot da tela de login
     */
    takeScreenshot(name = 'login-page') {
        return MobileHelpers.takeScreenshot(name);
    }
}

module.exports = new LoginPage();