import {sum_to_n_a, sum_to_n_b, sum_to_n_c} from "./sum";

// All three implementations produce the same result
console.log(sum_to_n_a(5));  // 15
console.log(sum_to_n_b(5));  // 15
console.log(sum_to_n_c(5));  // 15

console.log(sum_to_n_a(100));  // 5050
console.log(sum_to_n_b(100));  // 5050
console.log(sum_to_n_c(100));  // 5050