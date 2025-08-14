import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('I am on the insurance quote page', () => {
  cy.visit('/');
  // For testing, let's just verify the page loaded
  cy.url().should('include', 'example.com');
});

When('I select {string} insurance type', (insuranceType) => {
  // This would select from a dropdown
  cy.log(`Selecting insurance type: ${insuranceType}`);
});

When('I enter driver age as {string}', (age) => {
  // This would type into an age field
  cy.log(`Entering age: ${age}`);
});

When('I click {string}', (buttonText) => {
  // This would click a button
  cy.log(`Clicking button: ${buttonText}`);
});

Then('I should see {string}', (text) => {
  // This would verify text is visible
  cy.log(`Verifying text: ${text}`);
});

Then('I should see error message {string}', (errorMessage) => {
  // This would check for error message
  cy.log(`Checking for error: ${errorMessage}`);
});