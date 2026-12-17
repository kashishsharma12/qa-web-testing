# qa-web-testing
Web Applicationtesting
# Web Application Testing and Automation using Playwright

## Project Overview

This project focuses on manual testing and automated UI testing of a sample e-commerce web application using JavaScript and Playwright.

The objective is to validate important application functionalities, execute positive and negative test scenarios, identify defects, and generate automated test reports.

**Application Under Test:** https://www.saucedemo.com/

## Technologies Used

- JavaScript
- Playwright
- Node.js
- HTML and CSS (web technology fundamentals)
- Git and GitHub

## Features Tested

- Login with valid credentials
- Login with invalid credentials
- Empty field validation
- Product listing
- Add product to shopping cart
- Remove product from shopping cart
- Cart validation
- Checkout form validation
- Successful checkout

## Testing Types

- Manual Testing
- Functional Testing
- Positive Testing
- Negative Testing
- Regression Testing
- UI Automation Testing

## Project Structure

```text
qa-web-testing/
│
├── tests/
│   ├── login.spec.js
│   └── shopping.spec.js
│
├── test-documentation/
│   ├── manual-test-cases.md
│   └── bug-reports.md
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/kashishsharma12/qa-web-testing.git
```

Navigate to the project folder:

```bash
cd qa-web-testing
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Execute Tests

Run all automated tests:

```bash
npx playwright test
```

Run tests with a visible browser:

```bash
npx playwright test --headed
```

Open the HTML test report:

```bash
npx playwright show-report
```

## Test Execution Summary

Update this section after running your actual tests.

- Total test cases: [Your actual count]
- Passed: [Actual passed count]
- Failed: [Actual failed count]
- Skipped: [Actual skipped count]

## Bug Summary

Document only genuine application defects discovered during testing.

For each defect, include:
- Bug ID
- Bug description
- Steps to reproduce
- Expected result
- Actual result
- Severity and status

If no genuine application defects were found, mention that no confirmed application defects were identified during the executed test scenarios.

## Test Report

Add a screenshot of your actual Playwright HTML report here.

Example:

![Playwright Test Report](screenshots/playwright-report.png)

## Learning Outcomes

- Writing and executing manual test cases
- Automating browser interactions using Playwright
- Writing JavaScript test scripts
- Validating application behaviour using assertions
- Performing positive and negative testing
- Documenting defects
- Generating HTML test execution reports
