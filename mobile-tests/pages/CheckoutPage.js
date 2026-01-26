const MobileHelpers = require('../utils/helpers');

/**
 * Page Object Model for the Checkout screens
 */
class CheckoutPage {
    // Selectors - Checkout Information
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

    // Selectors - Checkout Overview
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

    // Selectors - Checkout Complete
    get completeHeader() {
        return $('~test-CHECKOUT: COMPLETE!');
    }

    get thankYouMessage() {
        return $('//*[@text="THANK YOU FOR YOU ORDER"]');
    }

    get backHomeButton() {
        return $('~test-BACK HOME');
    }

    // Actions - Checkout Information

    /**
     * Checks if on the checkout information screen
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
     * Fills the first name field
     */
    async fillFullName(fullName) {
        await this.fullNameField.waitForDisplayed({ timeout: 10000 });
        await this.fullNameField.clearValue();
        await this.fullNameField.setValue(fullName);
    }

    /**
     * Fills the last name field
     */
    async fillLastName(lastName) {
        await this.lastNameField.waitForDisplayed({ timeout: 10000 });
        await this.lastNameField.clearValue();
        await this.lastNameField.setValue(lastName);
    }

    /**
     * Fills the zip code field
     */
    async fillZipCode(zipCode) {
        await this.zipCodeField.waitForDisplayed({ timeout: 10000 });
        await this.zipCodeField.clearValue();
        await this.zipCodeField.setValue(zipCode);
    }

    /**
     * Fills all form fields
     */
    async fillCheckoutForm(fullName, lastName, zipCode) {
        await this.fillFullName(fullName);
        await this.fillLastName(lastName);
        await this.fillZipCode(zipCode);
        if (await browser.isKeyboardShown()) {
            await browser.hideKeyboard();
        }
    }

    /**
     * Clicks the Continue button
     */
    async clickContinue() {
        if (await browser.isKeyboardShown()) {
            await browser.hideKeyboard();
        }
        await browser.pause(500);
        await this.continueButton.waitForDisplayed({ timeout: 10000 });
        await this.continueButton.click();
    }

    /**
     * Clicks the Cancel button
     */
    clickCancel() {
        MobileHelpers.clickElement(this.cancelButton);
    }

    /**
     * Checks if error message is displayed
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
     * Gets the error message text
     */
    getErrorMessageText() {
        MobileHelpers.waitForElement(this.errorMessageText);
        const errorText = this.errorMessageText.getText();
        return errorText;
    }

    /**
     * Verifies specific error message
     */
    verifyErrorMessage(expectedText) {
        const actualText = this.getErrorMessageText();
        return actualText.includes(expectedText);
    }

    // Actions - Checkout Overview

    /**
     * Checks if on the overview screen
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
     * Gets the subtotal value
     */
    getItemTotal() {
        const text = MobileHelpers.getElementText(this.itemTotal);
        const value = text.replace('Item total: $', '').trim();
        console.log(`💰 Subtotal: $${value}`);
        return parseFloat(value);
    }

    /**
     * Gets the tax value
     */
    getTax() {
        const text = MobileHelpers.getElementText(this.tax);
        const value = text.replace('Tax: $', '').trim();
        return parseFloat(value);
    }

    /**
     * Gets the total value
     */
    getTotal() {
        const text = MobileHelpers.getElementText(this.total);
        const value = text.replace('Total: $', '').trim();
        console.log(`💰 Total: $${value}`);
        return parseFloat(value);
    }

    /**
     * Verifies if the total calculation is correct
     */
    verifyTotalCalculation() {
        const itemTotal = this.getItemTotal();
        const tax = this.getTax();
        const total = this.getTotal();
        const expectedTotal = itemTotal + tax;

        const isCorrect = Math.abs(total - expectedTotal) < 0.01;
        console.log(`🧮 Calculation verification:
            - Subtotal: $${itemTotal}
            - Tax: $${tax}
            - Expected Total: $${expectedTotal}
            - Actual Total: $${total}
            - Correct: ${isCorrect}`);

        return isCorrect;
    }

    /**
     * Clicks the Finish button
     */
    async clickFinish() {
        // Scroll down to ensure the FINISH button is visible
        await browser.execute('mobile: scrollGesture', {
            left: 100,
            top: 1000,
            width: 900,
            height: 1000,
            direction: 'down',
            percent: 2.0
        });
        await browser.pause(1000);

        await this.finishButton.waitForDisplayed({ timeout: 10000 });
        await this.finishButton.click();
    }

    // Actions - Checkout Complete

    /**
     * Checks if on the completion screen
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
     * Checks thank you message
     */
    isThankYouMessageDisplayed() {
        try {
            return this.thankYouMessage.isDisplayed();
        } catch (error) {
            // Text may vary, let's verify another way
            return this.completeHeader.isDisplayed();
        }
    }

    /**
     * Clicks the Back Home button
     */
    clickBackHome() {
        MobileHelpers.clickElement(this.backHomeButton);
    }

    /**
     * Verifies complete checkout completion
     */
    verifyCheckoutComplete() {
        const headerVisible = this.completeHeader.isDisplayed();
        const backHomeVisible = this.backHomeButton.isDisplayed();

        return headerVisible && backHomeVisible;
    }

    /**
     * Takes a screenshot of the checkout screen
     */
    takeScreenshot(name = 'checkout-page') {
        return MobileHelpers.takeScreenshot(name);
    }

    /**
     * Clears all form fields
     */
    clearForm() {
        this.fullNameField.clearValue();
        this.lastNameField.clearValue();
        this.zipCodeField.clearValue();
    }

    /**
     * Scrolls to the continue/finish button
     */
    scrollToButton() {
        MobileHelpers.scrollDown(0.3);
    }
}

module.exports = new CheckoutPage();