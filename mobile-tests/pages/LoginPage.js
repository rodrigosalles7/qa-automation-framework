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
    isDisplayed() {
        MobileHelpers.waitForElement(this.loginContainer);
        return this.loginContainer.isDisplayed();
    }

    /**
     * Preenche o campo de usuário
     */
    fillUsername(username) {
        MobileHelpers.waitForElement(this.usernameField);
        this.usernameField.clearValue();
        this.usernameField.setValue(username);
        console.log(`✏️ Username preenchido: ${username}`);
    }

    /**
     * Preenche o campo de senha
     */
    fillPassword(password) {
        MobileHelpers.waitForElement(this.passwordField);
        this.passwordField.clearValue();
        this.passwordField.setValue(password);
        console.log(`✏️ Password preenchido`);
    }

    /**
     * Clica no botão de login
     */
    clickLoginButton() {
        MobileHelpers.hideKeyboard();
        MobileHelpers.clickElement(this.loginButton);
        console.log(`🖱️ Botão de login clicado`);
    }

    /**
     * Realiza o login completo
     */
    login(username, password) {
        console.log(`🔐 Fazendo login com usuário: ${username}`);
        this.fillUsername(username);
        this.fillPassword(password);
        this.clickLoginButton();
    }

    /**
     * Verifica se a mensagem de erro está visível
     */
    isErrorMessageDisplayed() {
        try {
            MobileHelpers.waitForElement(this.errorMessage, 5000);
            return this.errorMessage.isDisplayed();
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