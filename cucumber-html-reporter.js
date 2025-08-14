// cucumber-html-reporter.js
const reporter = require('cucumber-html-reporter');

const options = {
  theme: 'bootstrap',
  jsonFile: 'cypress/reports/cucumber-report.json',
  output: 'cypress/reports/cucumber-report.html',
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: true,
  metadata: {
    'App Version': '1.0.0',
    'Test Environment': 'STAGING',
    'Browser': 'Chrome',
    'Platform': process.platform,
    'Parallel': 'Scenarios',
    'Executed': 'Local'
  },
  brandTitle: 'Insurance BDD Test Report',
  name: 'Cypress BDD Smoke Test Suite',
  storeScreenshots: true,
  noInlineScreenshots: false
};

reporter.generate(options);