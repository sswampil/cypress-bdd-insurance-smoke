// cypress/e2e/step_definitions/quote-steps.js
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('I am on the insurance quote page', () => {
  cy.visit('/quote');
  cy.get('[data-cy=quote-form]').should('be.visible');
});

When('I select {string} insurance type', (insuranceType) => {
  cy.get('[data-cy=insurance-type]').select(insuranceType);
});

When('I enter the following vehicle details:', (dataTable) => {
  const details = dataTable.rowsHash();
  Object.keys(details).forEach(key => {
    cy.get(`[data-cy=vehicle-${key}]`).type(details[key]);
  });
});

When('I enter the following driver details:', (dataTable) => {
  const details = dataTable.rowsHash();
  Object.keys(details).forEach(key => {
    cy.get(`[data-cy=driver-${key}]`).type(details[key]);
  });
});

When('I enter driver age as {string}', (age) => {
  cy.get('[data-cy=driver-age]').clear().type(age);
});

When('I enter valid vehicle details', () => {
  cy.get('[data-cy=vehicle-year]').type('2022');
  cy.get('[data-cy=vehicle-make]').type('Toyota');
  cy.get('[data-cy=vehicle-model]').type('Camry');
});

Then('I should see a quote between {string} and {string} per year', (min, max) => {
  cy.get('[data-cy=quote-amount]').should('be.visible').then(($el) => {
    const amount = parseInt($el.text().replace(/[^0-9]/g, ''));
    const minAmount = parseInt(min.replace(/[^0-9]/g, ''));
    const maxAmount = parseInt(max.replace(/[^0-9]/g, ''));
    expect(amount).to.be.within(minAmount, maxAmount);
  });
});

Then('the quote should include {string} coverage', (coverageType) => {
  cy.get('[data-cy=coverage-list]').should('contain', coverageType);
});

Then('no quote should be generated', () => {
  cy.get('[data-cy=quote-amount]').should('not.exist');
});