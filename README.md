# Shop Look Playwright Framework

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Install browser binaries:
   ```bash
   npx playwright install chromium
   ```
3. Run tests:
   ```bash
   npx playwright test
   ```

## Structure

- tests/e2e: end-to-end UI tests
- tests/api: API smoke tests
- src/pages: page object classes
- src/fixtures: reusable fixtures and test data

## Environment variables

- BASE_URL: base application URL
- TEST_EMAIL: test login email
- TEST_PASSWORD: test login password
