/**
 * JavaScript Utilities Library (Lodash-lite)
 * A collection of useful utility functions organized by category
 */

// ========== OBJECT UTILITIES ==========
const objectUtils = {
  /**
   * Creates a deep clone of an object/array
   * @param {*} obj - The object to clone
   * @returns {*} - Deeply cloned object
   */
  deepClone: (obj) => {
    if (obj === null || typeof obj !== 'object') return obj;
    if (obj instanceof Date) return new Date(obj.getTime());
    if (obj instanceof Array) return obj.map(item => objectUtils.deepClone(item));
    
    const clonedObj = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = objectUtils.deepClone(obj[key]);
      }
    }
    return clonedObj;
  },

  /**
   * Checks if a value is empty (null, undefined, empty object, empty array, empty string)
   * @param {*} value - The value to check
   * @returns {boolean} - True if the value is empty
   */
  isEmpty: (value) => {
    if (value == null) return true;
    if (typeof value === 'string' || Array.isArray(value)) return value.length === 0;
    if (typeof value === 'object') return Object.keys(value).length === 0;
    return false;
  },

  /**
   * Groups array elements by a specified key or function
   * @param {Array} array - The array to group
   * @param {Function|string} keyGetter - Function or property name to group by
   * @returns {Object} - Object with grouped arrays
   */
  groupBy: (array, keyGetter) => {
    return array.reduce((result, item) => {
      const key = typeof keyGetter === 'function' 
        ? keyGetter(item) 
        : item[keyGetter];
      
      if (!result[key]) {
        result[key] = [];
      }
      
      result[key].push(item);
      return result;
    }, {});
  }
};

// ========== ARRAY UTILITIES ==========
const arrayUtils = {
  /**
   * Flattens a nested array to a specified depth
   * @param {Array} array - The array to flatten
   * @param {number} depth - How deep to flatten (default: Infinity)
   * @returns {Array} - The flattened array
   */
  flattenArray: (array, depth = Infinity) => {
    return array.reduce((flat, toFlatten) => {
      return flat.concat(
        depth > 1 && Array.isArray(toFlatten) 
          ? arrayUtils.flattenArray(toFlatten, depth - 1) 
          : toFlatten
      );
    }, []);
  },

  /**
   * Returns unique values from an array
   * @param {Array} array - The array to process
   * @returns {Array} - Array with unique values
   */
  unique: (array) => {
    return [...new Set(array)];
  }
};

// ========== FUNCTION UTILITIES ==========
const functionUtils = {
  /**
   * Creates a debounced function that delays execution
   * @param {Function} func - The function to debounce
   * @param {number} wait - The number of milliseconds to delay
   * @returns {Function} - Debounced function
   */
  debounce: (func, wait) => {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  },

  /**
   * Creates a throttled function that only executes at most once per interval
   * @param {Function} func - The function to throttle
   * @param {number} limit - The time interval in milliseconds
   * @returns {Function} - Throttled function
   */
  throttle: (func, limit) => {
    let inThrottle;
    return (...args) => {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  /**
   * Composes multiple functions into a single function (right to left)
   * @param {...Function} funcs - The functions to compose
   * @returns {Function} - Composed function
   */
  compose: (...funcs) => {
    return (value) => {
      return funcs.reduceRight((acc, func) => func(acc), value);
    };
  }
};

// ========== DEMONSTRATION ==========
// Test and demonstrate all utility functions
const demoUtils = () => {
  console.log('=== JavaScript Utilities Library Demo ===\n');
  
  // Test deepClone
  console.log('1. deepClone:');
  const original = { a: 1, b: { c: 2, d: [3, 4] } };
  const cloned = objectUtils.deepClone(original);
  cloned.b.c = 99;
  console.log('Original:', original);
  console.log('Cloned (modified):', cloned);
  console.log('');
  
  // Test isEmpty
  console.log('2. isEmpty:');
  console.log('null:', objectUtils.isEmpty(null));
  console.log('empty object:', objectUtils.isEmpty({}));
  console.log('empty array:', objectUtils.isEmpty([]));
  console.log('empty string:', objectUtils.isEmpty(''));
  console.log('non-empty object:', objectUtils.isEmpty({ a: 1 }));
  console.log('');
  
  // Test groupBy
  console.log('3. groupBy:');
  const people = [
    { name: 'Alice', age: 21 },
    { name: 'Bob', age: 21 },
    { name: 'Charlie', age: 25 }
  ];
  const groupedByAge = objectUtils.groupBy(people, 'age');
  console.log('Grouped by age:', groupedByAge);
  console.log('');
  
  // Test flattenArray
  console.log('4. flattenArray:');
  const nestedArray = [1, [2, [3, [4]], 5]];
  const flattened = arrayUtils.flattenArray(nestedArray);
  console.log('Original:', nestedArray);
  console.log('Flattened:', flattened);
  console.log('');
  
  // Test unique
  console.log('5. unique:');
  const duplicates = [1, 2, 2, 3, 4, 4, 5];
  const uniqueValues = arrayUtils.unique(duplicates);
  console.log('With duplicates:', duplicates);
  console.log('Unique values:', uniqueValues);
  console.log('');
  
  // Test debounce (simulated)
  console.log('6. debounce:');
  let debounceCount = 0;
  const debounced = functionUtils.debounce(() => {
    debounceCount++;
    console.log('Debounced function called', debounceCount, 'times');
  }, 100);
  
  // Simulate multiple rapid calls
  console.log('Calling debounced function 5 times rapidly...');
  debounced();
  debounced();
  debounced();
  debounced();
  debounced();
  console.log('');
  
  // Test throttle (simulated)
  console.log('7. throttle:');
  let throttleCount = 0;
  const throttled = functionUtils.throttle(() => {
    throttleCount++;
    console.log('Throttled function called', throttleCount, 'times');
  }, 100);
  
  // Simulate multiple rapid calls
  console.log('Calling throttled function 5 times rapidly...');
  throttled();
  throttled();
  throttled();
  throttled();
  throttled();
  console.log('');
  
  // Test compose
  console.log('8. compose:');
  const addFive = x => x + 5;
  const multiplyByTwo = x => x * 2;
  const subtractTen = x => x - 10;
  
  const composed = functionUtils.compose(subtractTen, multiplyByTwo, addFive);
  console.log('Composed function: subtractTen(multiplyByTwo(addFive(x)))');
  console.log('Result for x = 10:', composed(10));
};

// Export all utilities for use in other modules
const utils = {
  ...objectUtils,
  ...arrayUtils,
  ...functionUtils,
  demo: demoUtils
};

// Run the demo if this is the main module
if (typeof require !== 'undefined' && require.main === module) {
  // Node.js environment
  utils.demo();
} else {
  // Browser environment - expose utils to window
  window.utils = utils;
}

// Export for use in Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = utils;
}