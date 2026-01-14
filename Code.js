class TestingLibrary {
  constructor () {
    this.sections = new Map();
    this.totalTests = 0;
    this.passedTests = 0;
    this.failedTests = 0;
  }

  describe(description, fn) {
    this.sections.set(description, { total: 0, passed: 0, failed: 0 });
    console.log(description)
    try {
      fn();
    } catch (e) {
      console.log('Error: ' + e.message);
    }
  }

  it(description, fn) {
    this.totalTests++;
    let { total, passed, failed } = this.sections.get(this.getCurrentSection());
    total++;
    try {
      fn();
      console.log('✔ ' + description);
      this.passedTests++;
      passed++;
    } catch (e) {
      console.log('✘ ' + description);
      console.log('  Error: ' + e.message);
      this.failedTests++;
      failed++;
    }
    this.sections.set(this.getCurrentSection(), { total: total, passed: passed, failed: failed });
  }

  assertEqual(actual, expected) {
    if (actual !== expected) {
      throw new Error('Expected ' + expected + ' but got ' + actual);
    }
  }

  assertTrue(value) {
    if (value !== true) {
      throw new Error('Expected true but got ' + value);
    }
  }

  assertFalse(value) {
    if (value !== false) {
      throw new Error('Expected false but got ' + value);
    }
  }

  assertThrows(fn) {
    let threw = false;
    try {
      fn();
    } catch (e) {
      threw = true;
    }
    if (!threw) {
      throw new Error('Expected function to throw an error');
    }
  }

  getCurrentSection() {
    let getLastKeyInMap = Array.from(this.sections)[this.sections.size-1][0];
    return getLastKeyInMap;
  }

  displaySummary() {
    console.log('--- Summary ---');
    for( let [section, value] of this.sections) {
      console.log(`(${section}) Total:${value.total}, Passed:${value.passed}, Failed:${value.failed}`);
    }
    console.log('--- Grand Total ---');
    console.log(`Total:${this.totalTests}, Passed:${this.passedTests}, Failed:${this.failedTests}`);
  }

}

function newTestLibrary() {
  return new TestingLibrary();
}
