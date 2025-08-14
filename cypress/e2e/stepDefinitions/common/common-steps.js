// cypress/e2e/step_definitions/common/common-steps.js
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('I am on the {string} page', (pageName) => {
  const pages = {
    'insurance quote': '/',
    'login': '/login',
    'registration': '/register',
    'contact information form': '/contact',
    'quote review': '/quotes/review'
  };
  cy.visit(pages[pageName.toLowerCase()]);
});

Given('I am logged in as a registered user', () => {
  cy.visit('/login');
  cy.get('[data-cy=email]').type(Cypress.env('username'));
  cy.get('[data-cy=password]').type(Cypress.env('password'));
  cy.get('[data-cy=login-button]').click();
  cy.url().should('include', '/dashboard');
});

When('I click {string}', (buttonText) => {
  cy.contains('button', buttonText).click();
});

Then('I should see {string}', (text) => {
  cy.contains(text).should('be.visible');
});

Then('I should see error message {string}', (errorMessage) => {
  cy.get('[data-cy=error-message]').should('contain', errorMessage);
});