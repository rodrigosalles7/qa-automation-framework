@Regression @checkout
Feature: E-commerce Checkout Flow

    As an e-commerce customer
    I want to complete a purchase
    In order to acquire products from the catalog

    Background:
        Given that I am logged in to the system

    @Smoke @positive
    Scenario: Complete purchase with valid data and verify calculation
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
        And I should see the item price
        And I should see the tax amount
        And I should see the correct total amount
        When I click the "Finish" button
        Then I should see the success message "Thank you for your order!"
        And I should see the order confirmation

    @positive
    Scenario: Remove product from cart
        When I add the product "Sauce Labs Backpack" to the cart
        And I remove the product "Sauce Labs Backpack" from the cart
        Then the cart badge should not be visible
        And the product button should change to "Add to cart"

    @negative
    Scenario Outline: Try to complete checkout with missing required field
        When I add the product "Sauce Labs Backpack" to the cart
        And I go to the cart
        And I click the "Checkout" button
        And I fill in the checkout data:
            | field      | value        |
            | firstName  | <firstName>  |
            | lastName   | <lastName>   |
            | postalCode | <postalCode> |
        And I click the "Continue" button
        Then I should see the error message "<error_message>"
        Examples:
            | firstName | lastName | postalCode | error_message                  |
            |           | Silva    | 12345-678  | Error: First Name is required  |
            | John      |          | 12345-678  | Error: Last Name is required   |
            | John      | Silva    |            | Error: Postal Code is required |

    @negative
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

    @positive
    Scenario: Cancel checkout and return to cart
        When I add the product "Sauce Labs Backpack" to the cart
        And I go to the cart
        And I click the "Checkout" button
        And I click the "Cancel" button
        Then I should be on the cart page
        And I should see "1" products in the cart