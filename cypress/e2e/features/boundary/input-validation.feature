# cypress/e2e/features/boundary/input-validation.feature
@boundary @validation
Feature: Input Field Validation
  As a system
  I want to validate all user inputs
  So that data integrity is maintained

  @phone
  Scenario Outline: Phone number validation boundaries
    Given I am on the contact information form
    When I enter phone number "<phone>"
    Then I should see validation "<result>"

    Examples:
      | phone          | result                    |
      | 123456789      | Invalid phone format      |
      | 1234567890     | Valid                     |
      | 12345678901    | Invalid phone format      |
      | abc1234567     | Only numbers allowed      |
      | 555-123-4567   | Valid                     |
      | +1-555-123-456 | Invalid phone format      |

  @email
  Scenario Outline: Email validation tests
    Given I am on the registration form
    When I enter email "<email>"
    Then email validation should show "<result>"

    Examples:
      | email                  | result                |
      | test@example.com       | Valid                 |
      | test.name@example.co   | Valid                 |
      | @example.com          | Invalid email format  |
      | test@                 | Invalid email format  |
      | test                  | Invalid email format  |
      | test@example          | Invalid email format  |
      | test..name@example.com| Invalid email format  |

  @coverage
  Scenario: Coverage amount boundaries
    Given I am selecting coverage amounts
    When I try to set coverage to "$0"
    Then I should see "Minimum coverage is $10,000"
    When I try to set coverage to "$10,000,001"
    Then I should see "Maximum coverage is $10,000,000"
    When I set coverage to "$500,000"
    Then the coverage should be accepted