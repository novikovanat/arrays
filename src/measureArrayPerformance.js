// 1. Implement a function called `measureArrayPerformance` that takes a function and an array as arguments.
// The `measureArrayPerformance` function should execute the provided function with the given array as input and measure the execution time.
//2. Use the `measureArrayPerformance` function to compare the performance of built-in array methods (`map`, `filter`, `reduce`, etc.)
// against your custom array manipulation functions.

import memoryObjSubstraction from './utils/memoryObjSubstraction.js';

export default function measureArrayPerformance(array) {
  //execution with custom function
  const memoryStart = process.memoryUsage();
  performance.mark('mark_start_custom');
  array.map((i) => i * 2);
  console.log('process:', process.uptime());
  // fn(array);
  const measure = performance.measure(
    'measure_end_custom',
    'mark_start_custom',
  );
  const memoryEnd = process.memoryUsage();
  console.log(memoryObjSubstraction(memoryEnd, memoryStart));
  console.log('measure:', measure);
  console.log('memoryEnd', memoryEnd);
  // performance.clearMarks();
  // performance.clearMeasures();
}

measureArrayPerformance([2, 4, 6]);
