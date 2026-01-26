# language: en
Feature: Login to Sauce Demo

    As a user of the system
    I want to log in to the application
    In order to access the system features

    Background:
        Given that I am on the login page

    @positive @login
    Scenario: Login with valid credentials
        When I fill the username field with "standard_user"
        And I fill the password field with "secret_sauce"
        And I click the login button
        Then I should be redirected to the products page
        And I should see the title "Products"

    @positive @login
    Scenario: Login and navigate to the cart
        When I fill the username field with "standard_user"
        And I fill the password field with "secret_sauce"
        And I click the login button
        Then I should be redirected to the products page
        When I click on the cart icon
        Then I should be on the cart page

    @negative @login
    Scenario: Login with incorrect password
        When I fill the username field with "standard_user"
        And I fill the password field with "wrong_password"
        And I click the login button
        Then I should see the error message "Epic sadface: Username and password do not match any user in this service"

    @negative @login
    Scenario: Login with non-existent user
        When I fill the username field with "non_existent_user"
        And I fill the password field with "secret_sauce"
        And I click the login button
        Then I should see the error message "Epic sadface: Username and password do not match any user in this service"

    @negative @login
    Scenario: Login with required fields blank - empty username
        When I fill the username field with ""
        And I fill the password field with "secret_sauce"
        And I click the login button
        Then I should see the error message "Epic sadface: Username is required"

    @negative @login
    Scenario: Login with required fields blank - empty password
        When I fill the username field with "standard_user"
        And I fill the password field with ""
        And I click the login button
        Then I should see the error message "Epic sadface: Password is required"

    @negative @login
    Scenario: Login with both fields empty
        When I fill the username field with ""
        And I fill the password field with ""
        And I click the login button
        Then I should see the error message "Epic sadface: Username is required"

    @negative @login
    Scenario: Login with locked user
        When I fill the username field with "locked_out_user"
        And I fill the password field with "secret_sauce"
        And I click the login button
        Then I should see the error message "Epic sadface: Sorry, this user has been locked out."