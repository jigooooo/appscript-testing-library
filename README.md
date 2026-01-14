# Testing Library for Google Apps Script

A lightweight, simple testing framework for Google Apps Script projects. Write and run tests directly in the Apps Script editor.

## Quick Start

Copy `Code.js` into your Google Apps Script project, then create a test file:

```javascript
function runTests() {
  let tester = newTestLibrary();
  
  tester.describe("Math Operations", () => {
    tester.it("should add numbers correctly", () => {
      tester.assertEqual(2 + 2, 4);
    });
    
    tester.it("should handle boolean assertions", () => {
      tester.assertTrue(5 > 3);
      tester.assertFalse(3 > 5);
    });
  });
  
  tester.displaySummary();
}
```

## API

### `newTestLibrary()`
Creates a new testing library instance.

### `describe(description, fn)`
Groups related tests into a section.

### `it(description, fn)`
Defines a single test case.

### Assertions

- **`assertEqual(actual, expected)`** - Asserts two values are equal
- **`assertTrue(value)`** - Asserts value is `true`
- **`assertFalse(value)`** - Asserts value is `false`
- **`assertThrows(fn)`** - Asserts function throws an error

### `displaySummary()`
Prints test results summary with pass/fail counts per section and grand total.

## License

Free to use and modify.
