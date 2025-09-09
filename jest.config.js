/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "node",
  testMatch: ["**/tests/**/*.spec.js"],
  testTimeout: 30000,
  reporters: [
    "default",
    ["jest-html-reporter", {
      pageTitle: "Test Report",
      outputPath: "reports/test-report.html",
      includeFailureMsg: true,
      includeConsoleLog: true
    }]
  ]
};
