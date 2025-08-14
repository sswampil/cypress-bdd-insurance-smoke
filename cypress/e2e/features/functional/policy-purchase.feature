# cypress/e2e/features/functional/policy-purchase.feature
@functional @purchase
Feature: Policy Purchase Flow
  As a customer with an approved quote
  I want to purchase an insurance policy
  So that I can be covered

  Background:
    Given I am logged in as a registered user
    And I have a saved quote with id "QT-2024-001"

  @positive @payment
  Scenario: Complete policy purchase with credit card
    Given I am on the quote review page
    When I click "Purchase Policy"
    And I select payment method "Credit Card"
    And I enter the following payment details:
      | cardNumber | 4111111111111111 |
      | expiry     | 12/25           |
      | cvv        | 123             |
      | name       | John Doe        |
    And I enter billing address:
      | street  | 123 Main St     |
      | city    | New York        |
      | state   | NY              |
      | zip     | 10001           |
    And I accept terms and conditions
    And I click "Complete Purchase"
    Then I should see "Payment Successful"
    And I should receive policy number starting with "POL-"
    And I should receive confirmation email
    And policy status should be "Active"

  @negative @payment
  Scenario: Purchase fails with invalid credit card
    Given I am on the quote review page
    When I click "Purchase Policy"
    And I enter invalid credit card "4111111111111112"
    And I click "Complete Purchase"
    Then I should see error "Invalid credit card number"
    And purchase should not be completed