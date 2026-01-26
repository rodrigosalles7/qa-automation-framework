/**
 * Funções auxiliares para testes mobile
 */

class MobileHelpers {
    /**
     * Espera até que um elemento esteja visível
     */
    static waitForElement(element, timeout = 30000) {
        element.waitForDisplayed({ timeout });
        return element;
    }

    /**
     * Espera até que um elemento esteja clicável
     */
    static waitForClickable(element, timeout = 30000) {
        element.waitForEnabled({ timeout });
        return element;
    }

    /**
     * Clica em um elemento com espera
     */
    static clickElement(element) {
        this.waitForClickable(element);
        element.click();
    }

    /**
     * Preenche um campo de texto
     */
    static fillField(element, text) {
        this.waitForElement(element);
        element.clearValue();
        element.setValue(text);
    }

    /**
     * Verifica se um elemento está visível
     */
    static isElementVisible(element) {
        try {
            return element.isDisplayed();
        } catch (error) {
            return false;
        }
    }

    /**
     * Verifica se um elemento contém o texto esperado
     */
    static verifyElementText(element, expectedText) {
        this.waitForElement(element);
        const actualText = element.getText();
        return actualText.includes(expectedText);
    }

    /**
     * Scroll até um elemento
     */
    static scrollToElement(element) {
        element.scrollIntoView();
    }

    /**
     * Tira screenshot com timestamp
     */
    static takeScreenshot(name) {
        const timestamp = new Date().getTime();
        const filename = `${name}-${timestamp}.png`;
        browser.saveScreenshot(`./screenshots/${filename}`);
        console.log(`📸 Screenshot salva: ${filename}`);
        return filename;
    }

    /**
     * Scroll vertical na tela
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
     * Scroll até encontrar um elemento (Android)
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
        throw new Error(`Elemento com texto "${text}" não encontrado após ${maxScrolls} scrolls`);
    }

    /**
     * Esconde o teclado (Android)
     */
    static hideKeyboard() {
        try {
            if (browser.isKeyboardShown()) {
                browser.hideKeyboard();
            }
        } catch (error) {
            console.log('Teclado já está oculto ou não disponível');
        }
    }

    /**
     * Reinicia o app
     */
    static restartApp() {
        browser.reset();
    }

    /**
     * Fecha o app
     */
    static closeApp() {
        browser.closeApp();
    }

    /**
     * Abre o app
     */
    static launchApp() {
        browser.launchApp();
    }

    /**
     * Aguarda um tempo específico
     */
    static wait(milliseconds) {
        browser.pause(milliseconds);
    }

    /**
     * Verifica se um elemento existe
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
     * Pega o texto de um elemento
     */
    static getElementText(element) {
        this.waitForElement(element);
        return element.getText();
    }

    /**
     * Verifica atributo de um elemento
     */
    static getElementAttribute(element, attribute) {
        this.waitForElement(element);
        return element.getAttribute(attribute);
    }

    /**
     * Swipe horizontal (direita para esquerda)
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
     * Swipe horizontal (esquerda para direita)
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