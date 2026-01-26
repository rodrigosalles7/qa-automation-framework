/**
 * Helper functions for mobile tests
 */

class MobileHelpers {
    /**
     * Waits until an element is visible
     */
    static waitForElement(element, timeout = 30000) {
        element.waitForDisplayed({ timeout });
        return element;
    }

    /**
     * Waits until an element is clickable
     */
    static waitForClickable(element, timeout = 30000) {
        element.waitForEnabled({ timeout });
        return element;
    }

    /**
     * Clicks an element with wait
     */
    static clickElement(element) {
        this.waitForClickable(element);
        element.click();
    }

    /**
     * Fills a text field
     */
    static fillField(element, text) {
        this.waitForElement(element);
        element.clearValue();
        element.setValue(text);
    }

    /**
     * Checks if an element is visible
     */
    static isElementVisible(element) {
        try {
            return element.isDisplayed();
        } catch (error) {
            return false;
        }
    }

    /**
     * Checks if an element contains the expected text
     */
    static verifyElementText(element, expectedText) {
        this.waitForElement(element);
        const actualText = element.getText();
        return actualText.includes(expectedText);
    }

    /**
     * Scrolls to an element
     */
    static scrollToElement(element) {
        element.scrollIntoView();
    }

    /**
     * Takes a screenshot with timestamp
     */
    static takeScreenshot(name) {
        const timestamp = new Date().getTime();
        const filename = `${name}-${timestamp}.png`;
        browser.saveScreenshot(`./screenshots/${filename}`);
        console.log(`📸 Screenshot saved: ${filename}`);
        return filename;
    }

    /**
     * Vertical scroll on screen
     */
    static scrollDown(percentage = 0.5) {
        const { width, height } = browser.getWindowSize();
        const startX = width / 2;
        const startY = height * 0.8;
        const endY = height * (1 - percentage);

        browser.touchAction([
            { action: 'press', x: startX, y: startY },
            { action: 'wait', ms: 500 },
            { action: 'moveTo', x: startX, y: endY },
            'release'
        ]);
    }

    /**
     * Scroll to find an element (Android)
     */
    static scrollToElementAndroid(text, maxScrolls = 5) {
        for (let i = 0; i < maxScrolls; i++) {
            try {
                const element = $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().textContains("${text}"))`);
                if (element.isDisplayed()) {
                    return element;
                }
            } catch (error) {
                this.scrollDown();
            }
        }
        throw new Error(`Element with text "${text}" not found after ${maxScrolls} scrolls`);
    }

    /**
     * Hides the keyboard (Android)
     */
    static hideKeyboard() {
        try {
            if (browser.isKeyboardShown()) {
                browser.hideKeyboard();
            }
        } catch (error) {
            console.log('Keyboard is already hidden or not available');
        }
    }

    /**
     * Restarts the app
     */
    static restartApp() {
        browser.reset();
    }

    /**
     * Closes the app
     */
    static closeApp() {
        browser.closeApp();
    }

    /**
     * Launches the app
     */
    static launchApp() {
        browser.launchApp();
    }

    /**
     * Waits for a specific time
     */
    static wait(milliseconds) {
        browser.pause(milliseconds);
    }

    /**
     * Checks if an element exists
     */
    static elementExists(selector) {
        try {
            const element = $(selector);
            return element.isExisting();
        } catch (error) {
            return false;
        }
    }

    /**
     * Gets the text of an element
     */
    static getElementText(element) {
        this.waitForElement(element);
        return element.getText();
    }

    /**
     * Gets an element attribute
     */
    static getElementAttribute(element, attribute) {
        this.waitForElement(element);
        return element.getAttribute(attribute);
    }

    /**
     * Horizontal swipe (right to left)
     */
    static swipeLeft() {
        const { width, height } = browser.getWindowSize();
        const startX = width * 0.9;
        const endX = width * 0.1;
        const y = height / 2;

        browser.touchAction([
            { action: 'press', x: startX, y: y },
            { action: 'wait', ms: 500 },
            { action: 'moveTo', x: endX, y: y },
            'release'
        ]);
    }

    /**
     * Horizontal swipe (left to right)
     */
    static swipeRight() {
        const { width, height } = browser.getWindowSize();
        const startX = width * 0.1;
        const endX = width * 0.9;
        const y = height / 2;

        browser.touchAction([
            { action: 'press', x: startX, y: y },
            { action: 'wait', ms: 500 },
            { action: 'moveTo', x: endX, y: y },
            'release'
        ]);
    }
}

module.exports = MobileHelpers;