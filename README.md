
# Selenium Assignment

## Project Overview

This project contains two automated test cases using JavaScript and Selenium WebDriver.

Website: https://the-internet.herokuapp.com/dynamic_controls

## Test Cases

### Test 1: Remove the Checkbox

1. Open the Dynamic Controls webpage.
2. Verify that the checkbox is displayed.
3. Click the Remove button.
4. Verify that the message "It's gone!" appears.
5. Verify that the checkbox is no longer present on the page.

### Test 2: Enable the Text Field

1. Open a fresh webpage.
2. Verify that the text field is disabled.
3. Click the Enable button.
4. Wait until the text field becomes enabled.
5. Enter the name "Shounok Sikder".
6. Verify that the entered name is correct.
7. Verify that the message "It's enabled!" appears.

## Technologies Used

- JavaScript
- Node.js
- Selenium WebDriver 4.55.0
- Mozilla Firefox

## Project Setup

Install dependencies:

```bash
npm install
```

## How to Run

Run the following command:

```bash
npm test
```

## Test Execution Result

Both automated test cases passed successfully.

![Test Execution Screenshot](screenshots/tests-passed.png)
