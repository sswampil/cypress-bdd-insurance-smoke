# cypress/e2e/features/api/insurance-api.feature
@api @integration
Feature: Insurance API Testing
  As a system integrator
  I want to test insurance APIs
  So that I ensure data consistency

  @api-positive
  Scenario: Create quote via API
    Given I have valid authentication token
    When I send POST request to "/api/quotes" with:
      """
      {
        "insuranceType": "auto",
        "vehicleYear": 2022,
        "vehicleMake": "Honda",
        "vehicleModel": "Civic",
        "driverAge": 30,
        "zipCode": "10001"
      }
      """
    Then the response status should be 201
    And the response should contain "quoteId"
    And the response should contain "premium"
    And the premium should be between 500 and 3000

  @api-negative
  Scenario: API request with missing required fields
    Given I have valid authentication token
    When I send POST request to "/api/quotes" with:
      """
      {
        "insuranceType": "auto",
        "vehicleYear": 2022
      }
      """
    Then the response status should be 400
    And the response should contain error "Missing required fields"

  @api-performance
  Scenario: API response time validation
    Given I have valid authentication token
    When I send GET request to "/api/policies"
    Then the response time should be less than 2000ms
    And the response status should be 200