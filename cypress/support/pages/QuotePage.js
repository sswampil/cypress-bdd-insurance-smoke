// cypress/support/pages/QuotePage.js
class QuotePage {
  constructor() {
    this.insuranceType = '[data-cy=insurance-type]';
    this.vehicleYear = '[data-cy=vehicle-year]';
    this.vehicleMake = '[data-cy=vehicle-make]';
    this.vehicleModel = '[data-cy=vehicle-model]';
    this.driverAge = '[data-cy=driver-age]';
    this.getQuoteBtn = '[data-cy=get-quote-btn]';
    this.quoteAmount = '[data-cy=quote-amount]';
  }

  selectInsuranceType(type) {
    cy.get(this.insuranceType).select(type);
  }

  enterVehicleDetails(year, make, model) {
    cy.get(this.vehicleYear).type(year);
    cy.get(this.vehicleMake).type(make);
    cy.get(this.vehicleModel).type(model);
  }

  enterDriverAge(age) {
    cy.get(this.driverAge).type(age);
  }

  clickGetQuote() {
    cy.get(this.getQuoteBtn).click();
  }

  verifyQuoteAmount(min, max) {
    cy.get(this.quoteAmount).should('be.visible').then(($el) => {
      const amount = parseInt($el.text().replace(/[^0-9]/g, ''));
      expect(amount).to.be.within(min, max);
    });
  }
}

export default new QuotePage();