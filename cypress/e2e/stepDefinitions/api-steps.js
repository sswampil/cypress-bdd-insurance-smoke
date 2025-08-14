// cypress/e2e/step_definitions/api-steps.js
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

let response;
let startTime;

Given('I have valid authentication token', () => {
  cy.request('POST', `${Cypress.env('apiUrl')}/auth/login`, {
    email: Cypress.env('username'),
    password: Cypress.env('password')
  }).then((authResponse) => {
    cy.wrap(authResponse.body.token).as('authToken');
  });
});

When('I send POST request to {string} with:', (endpoint, requestBody) => {
  cy.get('@authToken').then((token) => {
    startTime = Date.now();
    cy.request({
      method: 'POST',
      url: `${Cypress.env('apiUrl')}${endpoint}`,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.parse(requestBody),
      failOnStatusCode: false
    }).then((res) => {
      response = res;
    });
  });
});

When('I send GET request to {string}', (endpoint) => {
  cy.get('@authToken').then((token) => {
    startTime = Date.now();
    cy.request({
      method: 'GET',
      url: `${Cypress.env('apiUrl')}${endpoint}`,
      headers: {
        'Authorization': `Bearer ${token}`
      }
    }).then((res) => {
      response = res;
    });
  });
});

Then('the response status should be {int}', (statusCode) => {
  expect(response.status).to.equal(statusCode);
});

Then('the response should contain {string}', (field) => {
  expect(response.body).to.have.property(field);
});

Then('the response should contain error {string}', (errorMessage) => {
  expect(response.body.error).to.include(errorMessage);
});

Then('the premium should be between {int} and {int}', (min, max) => {
  expect(response.body.premium).to.be.within(min, max);
});

Then('the response time should be less than {int}ms', (maxTime) => {
  const responseTime = Date.now() - startTime;
  expect(responseTime).to.be.lessThan(maxTime);
});