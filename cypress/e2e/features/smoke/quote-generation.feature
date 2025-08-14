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
    And I enter driver age as "35"
    And I click "Get Quote"
    Then I should see "Your Quote"

  @negative @quote
  Scenario: Attempt quote with invalid age
    When I select "Auto" insurance type
    And I enter driver age as "15"
    And I click "Get Quote"
    Then I should see error message "Minimum driver age is 16"