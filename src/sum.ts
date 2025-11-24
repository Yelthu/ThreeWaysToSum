/**
 * Three unique implementations of sum_to_n function
 * Calculates the summation from 1 to n: sum_to_n(5) === 1 + 2 + 3 + 4 + 5 === 15
 * Assuming this input will always produce a result lesser than Number.MAX_SAFE_INTEGER.
 */

/**
 * Implementation A: Iterative Approach
 * Complexity:
 * - Time: O(n) - Iterates through all numbers from 1 to n
 * - Space: O(1) - 0nly uses a single accumulator variable
 * Efficiency: Good for small to medium values of n. Simple and easy to understand.
 */
function sum_to_n_a(n: number): number {
    let sum: number = 0;
    for (let i = 0; i <= n; i++) {
        sum += i;
    }
    return sum;
}

/**
 * Implementation B: Mathematical Approach
 * Complexity:
 * - Time: O(1) - Single arithmetic operation
 * - Space: O(1) - No additional variables need
 * Efficiency: Most efficient approach. Uses the mathematical formula.
 */
function sum_to_n_b(n: number): number {
    return (n * (n + 1)) / 2;
}

/**
 * Implementation C: Recursive Approach
 * Complexity:
 * - Time: O(n) - Makes n recursive calls
 * - Space: O(n) - Call stack grows to depth n
 * Efficiency: Less efficient than the iterative approach due to (function call and recursive overheads).
 */
function sum_to_n_c(n: number): number {
    if (n <= 0) {
        return 0;
    }
    if (n === 1) {
        return 1;
    }
    return n + sum_to_n_c(n - 1);
}


export {sum_to_n_a, sum_to_n_b, sum_to_n_c};