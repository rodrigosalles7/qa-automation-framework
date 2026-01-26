/**
 * Locators para as páginas de Checkout
 */
const CheckoutPageLocators = {
    // Cart Page
    cartItems: '[data-test="inventory-item"]',
    checkoutButton: '[data-test="checkout"]',
    continueShoppingButton: '[data-test="continue-shopping"]',
    // removeButtons: '[class*="cart_button"]',

    // Checkout Information Page
    firstNameInput: '[data-test="firstName"]',
    lastNameInput: '[data-test="lastName"]',
    postalCodeInput: '[data-test="postalCode"]',
    continueButton: '[data-test="continue"]',
    cancelButton: '[data-test="cancel"]',
    errorMessage: '[data-test="error"]',

    // Checkout Overview Page
    itemTotal: '[data-test="subtotal-label"]',
    tax: '[data-test="tax-label"]',
    total: '[data-test="total-label"]',
    finishButton: '[data-test="finish"]',

    // Checkout Complete Page
    completeHeader: '[data-test="complete-header"]',
    completeText: '[data-test="complete-text"]',
    backHomeButton: '[data-test="back-to-products"]'
};

module.exports = CheckoutPageLocators;
