function sum(a, b) {
  // Known issue: using assignment (=) instead of addition (+)
  return a = b;
}

console.log(sum(5, 3)); // Expected: 8, Actual: 3
