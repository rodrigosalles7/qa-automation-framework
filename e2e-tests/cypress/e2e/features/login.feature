@Regression @login
Feature: Login to Sauce Demo

    As a user of the system
    I want to log in to the application
    In order to access the system features

    Background:
        Given that I am on the login page

    @Smoke @positive
    Scenario: Login and navigate to the cart
        When I fill the username field with "standard_user"
        And I fill the password field with "secret_sauce"
        And I click the login button
        Then I should be redirected to the products page
        When I click on the cart icon
        Then I should be on the cart page

    @negative
    Scenario Outline: Login with invalid credentials and missing fields
        When I fill the username field with "<username>"
        And I fill the password field with "<password>"
        And I click the login button
        Then I should see the error message "<error_message>"
        Examples:
            | username          | password       | error_message                                                             |
            | standard_user     | wrong_password | Epic sadface: Username and password do not match any user in this service |
            | non_existent_user | secret_sauce   | Epic sadface: Username and password do not match any user in this service |
            |                   | secret_sauce   | Epic sadface: Username is required                                        |
            | standard_user     |                | Epic sadface: Password is required                                        |
            |                   |                | Epic sadface: Username is required                                        |
            | locked_out_user   | secret_sauce   | Epic sadface: Sorry, this user has been locked out.                       |
