# language: en
Feature: E-commerce Checkout Flow

    As an e-commerce customer
    I want to complete a purchase
    In order to acquire products from the catalog

    Background:
        Given that I am logged in to the system as "standard_user"

    @positive @checkout
    Scenario: Add product to cart successfully
        When I add the product "Sauce Labs Backpack" to the cart
        Then the cart badge should show "1"
        And the product button should change to "Remove"

    @positive @checkout
    Scenario: Add multiple products to cart
        When I add the product "Sauce Labs Backpack" to the cart
        And I add the product "Sauce Labs Bike Light" to the cart
        And I add the product "Sauce Labs Bolt T-Shirt" to the cart
        Then the cart badge should show "3"

    @positive @checkout
    Scenario: Remove product from cart
        When I add the product "Sauce Labs Backpack" to the cart
        And I remove the product "Sauce Labs Backpack" from the cart
        Then the cart badge should not be visible
        And the product button should change to "Add to cart"

    @positive @checkout
    Scenario: Complete purchase with valid data
        When I add the product "Sauce Labs Backpack" to the cart
        And I add the product "Sauce Labs Bike Light" to the cart
        And I go to the cart
        Then I should see "2" products in the cart
        When I click the "Checkout" button
        And I fill in the checkout data:
            | field      | value     |
            | firstName  | John      |
            | lastName   | Silva     |
            | postalCode | 12345-678 |
        And I click the "Continue" button
        Then I should be on the order review page
        And I should see the order summary
        When I click the "Finish" button
        Then I should see the success message "Thank you for your order!"
        And I should see the order confirmation

    @positive @checkout
    Scenario: Verify calculation of values in checkout
        When I add the product "Sauce Labs Backpack" to the cart
        And I go to the cart
        And I click the "Checkout" button
        And I fill in the checkout data:
            | field      | value     |
            | firstName  | Maria     |
            | lastName   | Santos    |
            | postalCode | 54321-987 |
        And I click the "Continue" button
        Then I should see the item price
        And I should see the tax amount
        And I should see the correct total amount

    @negative @checkout
    Scenario: Try to complete checkout without filling in first name
        When I add the product "Sauce Labs Backpack" to the cart
        And I go to the cart
        And I click the "Checkout" button
        And I fill in the checkout data:
            | field      | value     |
            | firstName  |           |
            | lastName   | Silva     |
            | postalCode | 12345-678 |
        And I click the "Continue" button
        Then I should see the error message "Error: First Name is required"

    @negative @checkout
    Scenario: Try to complete checkout without filling in last name
        When I add the product "Sauce Labs Backpack" to the cart
        And I go to the cart
        And I click the "Checkout" button
        And I fill in the checkout data:
            | field      | value     |
            | firstName  | John      |
            | lastName   |           |
            | postalCode | 12345-678 |
        And I click the "Continue" button
        Then I should see the error message "Error: Last Name is required"

    @negative @checkout
    Scenario: Try to complete checkout without filling in postal code
        When I add the product "Sauce Labs Backpack" to the cart
        And I go to the cart
        And I click the "Checkout" button
        And I fill in the checkout data:
            | field      | value |
            | firstName  | John  |
            | lastName   | Silva |
            | postalCode |       |
        And I click the "Continue" button
        Then I should see the error message "Error: Postal Code is required"

    @negative @checkout
    Scenario: Try to access checkout with empty cart
        When I go to the cart
        Then the "Checkout" button should be visible
        When I click the "Checkout" button
        And I fill in the checkout data:
            | field      | value     |
            | firstName  | John      |
            | lastName   | Silva     |
            | postalCode | 12345-678 |
        And I click the "Continue" button
        Then I should be on the order review page
        And the product list should be empty

    @positive @checkout
    Scenario: Cancel checkout and return to cart
        When I add the product "Sauce Labs Backpack" to the cart
        And I go to the cart
        And I click the "Checkout" button
        And I click the "Cancel" button
        Then I should be on the cart page
        And I should see "1" products in the cart