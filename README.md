# Sum to N - Three TypeScript Implementations

This module provides three unique implementations of a function that calculates the summation from 1 to n.

## Problem Statement

Calculate the sum of all integers from 1 to n (inclusive).

**Example**: `sum_to_n(5) === 1 + 2 + 3 + 4 + 5 === 15`

## Implementations

### Implementation A: Iterative Approach

```typescript
function sum_to_n_a(n: number): number {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
```

**Complexity Analysis:**
- **Time Complexity**: O(n) - Iterates through all numbers from 1 to n
- **Space Complexity**: O(1) - 0nly uses a single accumulator variable

**Efficiency**: Good for small to medium values of n. Simple and easy to understand.

---

### Implementation B: Mathematical Formula

```typescript
function sum_to_n_b(n: number): number {
  return (n * (n + 1)) / 2;
}
```

**Complexity Analysis:**
- **Time Complexity**: O(1) - Single arithmetic operation
- **Space Complexity**: O(1) - No additional variables need

**Efficiency**: Most efficient approach. Uses the mathematical formula.

**Note**: For very large n, ensure `n * (n + 1)` doesn't exceed `Number.MAX_SAFE_INTEGER`.

---

### Implementation C: Recursive Approach

```typescript
function sum_to_n_c(n: number): number {
  if (n <= 0) {
    return 0;
  }
  if (n === 1) {
    return 1;
  }
  return n + sum_to_n_c(n - 1);
}
```

**Complexity Analysis:**
- **Time Complexity**: O(n) - Makes n recursive calls
- **Space Complexity**: Call stack grows to depth n

**Efficiency**: Less efficient than the iterative approach due to (function call and recursive overheads).

---

## Usage

```typescript
import { sum_to_n_a, sum_to_n_b, sum_to_n_c } from './sum-to-n';

// All three implementations produce the same result
console.log(sum_to_n_a(5));  // 15
console.log(sum_to_n_b(5));  // 15
console.log(sum_to_n_c(5));  // 15

console.log(sum_to_n_a(100));  // 5050
console.log(sum_to_n_b(100));  // 5050
console.log(sum_to_n_c(100));  // 5050
```

## Performance Comparison

| Implementation | Time Complexity | Space Complexity | Best For |
|---------------|----------------|------------------|----------|
| A (Iterative) | O(n) | O(1) | Small to medium n, readability |
| B (Formula) | O(1) | O(1) | **All cases (optimal)** |
| C (Recursive) | O(n) | O(n) | Educational purposes, small n |

## Running the Project

Install dependencies:

```bash
npm install

Run directly with ts-node:
npm run start
```

## Recommendation

**Use Implementation B (Mathematical Formula)** for production code as it provides:
- Constant time performance
- Minimal memory usage
- Simplicity and elegance