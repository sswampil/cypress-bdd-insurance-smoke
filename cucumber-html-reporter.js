const reporter = require('cucumber-html-reporter');

const options = {
  theme: 'bootstrap',
  jsonFile: 'cypress/reports/cucumber-report.json',
  output: 'cypress/reports/cucumber-report.html',
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: false,
  metadata: {
    'App Version': '1.0.0',
    'Test Environment': 'STAGING',
    'Browser': 'Chrome',
    'Platform': process.platform,
    'Executed': 'Local'
  },
  brandTitle: 'Insurance BDD Test Report',
  name: 'Cypress BDD Smoke Test Suite'
};

reporter.generate(options);