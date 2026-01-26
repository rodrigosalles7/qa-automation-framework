const MobileHelpers = require('../utils/helpers');

/**
 * Page Object Model for the Login screen
 */
class LoginPage {
    // Selectors using accessibility ID and XPath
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
        // Error message may appear in different formats
        return $('//*[@content-desc="test-Error message"]');
    }

    get errorMessageText() {
        return $('//android.view.ViewGroup[@content-desc="test-Error message"]/android.widget.TextView');
    }

    get loginContainer() {
        return $('~test-Login');
    }

    // Actions

    /**
     * Checks if the login page is visible
     */
    async isDisplayed() {
        await this.loginContainer.waitForDisplayed({ timeout: 10000 });
        return await this.loginContainer.isDisplayed();
    }

    /**
     * Fills the username field
     */
    async fillUsername(username) {
        await this.usernameField.waitForDisplayed({ timeout: 10000 });
        await this.usernameField.clearValue();
        await this.usernameField.setValue(username);
    }

    /**
     * Fills the password field
     */
    async fillPassword(password) {
        await this.passwordField.waitForDisplayed({ timeout: 10000 });
        await this.passwordField.clearValue();
        await this.passwordField.setValue(password);
    }

    /**
     * Clicks the login button
     */
    async clickLoginButton() {
        try {
            const isKeyboardShown = await browser.isKeyboardShown();
            if (isKeyboardShown) {
                await browser.hideKeyboard();
            }
        } catch (e) {
            // Keyboard may not be visible
        }
        await this.loginButton.waitForDisplayed({ timeout: 10000 });
        await this.loginButton.click();
    }

    /**
     * Performs the complete login
     */
    async login(username, password) {
        await this.fillUsername(username);
        await this.fillPassword(password);
        await this.clickLoginButton();
    }

    /**
     * Checks if the error message is visible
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
     * Gets the error message text
     */
    async getErrorMessageText() {
        await this.errorMessageText.waitForDisplayed({ timeout: 5000 });
        const errorText = await this.errorMessageText.getText();
        return errorText;
    }

    /**
     * Checks if it contains specific error text
     */
    verifyErrorMessage(expectedText) {
        const actualText = this.getErrorMessageText();
        return actualText.includes(expectedText);
    }

    /**
     * Clears the login fields
     */
    clearFields() {
        this.usernameField.clearValue();
        this.passwordField.clearValue();
    }

    /**
     * Checks if the fields are empty
     */
    areFieldsEmpty() {
        const usernameValue = this.usernameField.getText();
        const passwordValue = this.passwordField.getText();
        return usernameValue === '' && passwordValue === '';
    }

    /**
     * Checks if the login button is enabled
     */
    isLoginButtonEnabled() {
        return this.loginButton.isEnabled();
    }

    /**
     * Takes a screenshot of the login screen
     */
    takeScreenshot(name = 'login-page') {
        return MobileHelpers.takeScreenshot(name);
    }
}

module.exports = new LoginPage();