/** 
 * Utility functions for week 3
 */

import { compose, flattenArray, groupBy, isEmpty } from "./utils-sample";

export const objectUtils = {
    // Deep clone an object or array
    deepClone: (object) => {
        if (object === null || typeof object !== 'object') return object;
        if (object instanceof Date) return new Date(object.getTime());
        if (object instanceof Array) return object.map(item => objectUtils.deepClone(item));

        const clonedObject = {};
        for (const key in object) {
            if (object.hasOwnProperty(key)) {
                clonedObject[key] = objectUtils.deepClone(object[key]);
            }
        }
        return clonedObject;
    },

    // Check if a value is empty (null, undefined, empty object, empty array, empty string)
    isEmpty: (value) => {
        if (value == null) return true;
        if (typeof value === 'string' || Array.isArray(value)) return value.length === 0;
        if (typeof value === 'object') return Object.keys(value).length === 0;
        return false;
    },

    // Group array elements by a specified key or function
    groupBy: (array, keyFetcher) => {
        return array.reduce((result, item) => {
            const key = typeof keyFetcher === 'function'
            ? keyFetcher(item) :
            item[keyFetcher];

            if (!result[key]) {
                result[key] = [];
            }

            result[key].push(item);
            return result;
        }, {});
    }
    }

export const arrayUtils = {
    flattenArray: (array, depth = infinity) => {
        if (!Array.isArray(array) || depth < 1) return array.slice();
        const result = [];
        for (const item of array) {
            if (Array.isArray(item)) {
                result.push(...arrayUtils.flattenArray(item, depth - 1));
            } else {
                result.push(item);
            }
        }
        return result;
    },

    // Remove duplicates from an array
    removeDuplicates: (array) => {
        return Array.from(new Set(array));
    },
}

export const functionUtils = {

    //debounce a function
    debounce: (func, wait) => {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    },

    //throttle a function
    throttle: (func, limit) => {
        let throttle;
        return (...args) => {
            if (!throttle) {
                func.apply(this, args);
                throttle = true;
                setTimeout(() => throttle = false, limit);
            }
        }
    },

    //compose multi functions to single one
    compose: (...funcs) => {
        return (value) => {
            return funcs.reduceRight((acc, func) => func(acc), value);
        }
    }
}