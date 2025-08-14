# cypress/e2e/features/smoke/quote-generation.feature
@smoke @critical
Feature: Insurance Quote Generation
  As a potential customer
  I want to generate insurance quotes
  So that I can compare coverage options and prices

  Background:
    Given I am on the insurance quote page

  @positive @quote
  Scenario: Generate auto insurance quote with valid data
    When I select "Auto" insurance type
    And I enter the following vehicle details:
      | year  | 2022        |
      | make  | Toyota      |
      | model | Camry       |
      | usage | Personal    |
    And I enter the following driver details:
      | age           | 35          |
      | drivingYears  | 15          |
      | accidents     | 0           |
      | zipCode       | 10001       |
    And I click "Get Quote"
    Then I should see a quote between "$500" and "$2000" per year
    And the quote should include "Comprehensive" coverage
    And the quote should include "Collision" coverage
    And I should see "Save Quote" button

  @negative @quote
  Scenario: Attempt quote with invalid age (boundary test)
    When I select "Auto" insurance type
    And I enter driver age as "15"
    And I click "Get Quote"
    Then I should see error message "Minimum driver age is 16"
    And no quote should be generated

  @boundary @quote
  Scenario Outline: Test age boundaries for quote generation
    When I select "Auto" insurance type
    And I enter driver age as "<age>"
    And I enter valid vehicle details
    And I click "Get Quote"
    Then I should see "<result>"

    Examples:
      | age | result                             |
      | 15  | Minimum driver age is 16           |
      | 16  | quote successfully generated       |
      | 25  | quote successfully generated       |
      | 65  | quote successfully generated       |
      | 100 | Maximum driver age is 99           |
      | 101 | Maximum driver age is 99           |