// /**
//  * Custom Cypress Commands
//  */

// // Login command
// Cypress.Commands.add('login', (username, password) => {
//     cy.visit('/');
//     cy.get('[data-test="username"]').type(username);
//     cy.get('[data-test="password"]').type(password);
//     cy.get('[data-test="login-button"]').click();
//     cy.url().should('include', '/inventory.html');
// });

// // Add product to cart command
// Cypress.Commands.add('addToCart', (productName) => {
//     cy.contains('.inventory_item', productName)
//         .find('button')
//         .click();
// });

// // Go to cart command
// Cypress.Commands.add('goToCart', () => {
//     cy.get('.shopping_cart_link').click();
//     cy.url().should('include', '/cart.html');
// });

// // Checkout command
// Cypress.Commands.add('checkout', (firstName, lastName, postalCode) => {
//     cy.get('[data-test="checkout"]').click();
//     cy.get('[data-test="firstName"]').type(firstName);
//     cy.get('[data-test="lastName"]').type(lastName);
//     cy.get('[data-test="postalCode"]').type(postalCode);
//     cy.get('[data-test="continue"]').click();
// });

// // Complete order command
// Cypress.Commands.add('completeOrder', () => {
//     cy.get('[data-test="finish"]').click();
//     cy.get('.complete-header').should('be.visible');
// });