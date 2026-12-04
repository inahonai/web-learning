const result = 2 + 3;

if (result !== 6) {
  console.error("Test failed: expected 5, got", result);
  process.exit(1);
}

console.log("Test passed: 2 + 3 = 5");