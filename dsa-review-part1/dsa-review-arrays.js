//! Fundementals of the DSA, data is structured in primitive and non-primitive data types, primitives in most fundemental languages are boolean i.e. true or false, integer (numbers), strings, etc. Non-primitives includes arrays, Objects, and functions in the JS language:

// NOTE SUBJECT ARRAYS (Iterable):
/*--- This is the funmenetal operations of the DSA in the realm of arrays which are again NON-Primitive data structures thus mutable ---*/

// Arrays are mutables non-primitive data type and the manupiulation of the arrays is one of the most essential parts of the data storage and retrieval of information operations:

//* Here in this function of getTwoSum we will pass in the array of nums that is sorted and use the two pointer technique to find the k-target that exists in this array of iterables using the most efficent techniques as not to create More Space than needed:
const getTwoSum = (arr, k) => {
    //* Strict validation of the input values of the params:
    if (!Array.isArray(arr)) throw new TypeError('arr argh must be array object');
    if (!arr.every(item => typeof item === 'number')) throw new RangeError('every element of the arr object must be a number data type!');
    if (arr.length <= 2) throw new RangeError('must contain at least 2 elements within input array');
    if (typeof (k) !== 'number' || !isFinite(k)) throw new Error('k must be a number');

    //* main logic of the function of the getTwoSum:
    //* init the left pointer which points to the left bound index of the array and the right bound pointer which points to the right side of the array:

    let left = 0;
    let right = arr.length - 1;

    // conditional loop which checks until the condition is met when k will equal to the target sum:
    while (left < right) {
        // capture the sum so far which the sum of the left bound element and right bound element of the array
        const sum = arr[left] + arr[right];
        if (sum === k) {
            //^ return the finished return in an object format:
            return {
                values: [arr[left], arr[right]],
                indices: [left, right]
            };
        } else if (sum < k) {
            left++;
        } else {
            right--;
        }
    }
    //* error for the wrong input if the sum cannot be equal to the target array:
    return new Error('no two elements will equal to the target sum of k in the input array argh');
}

//^ two arghs being passed in into the function using the console.log for better readability, reusability as it will only exist in this instance only:
console.log(getTwoSum([2, 3, 5, 7, 11, 15], 9));

//* NOTE Helper function: 
/*--- Create a helper function which validates for similar problem ---*/
//* this is a memoized function:
const validateArrayAndK = (arr, k, options = {}) => {
    const {
        nameArr = 'arr',
        nameK = 'k',
        numericOnly = true,
        minLength = 2,
    } = options;

    //* 1 validate the array:
    if (!Array.isArray(arr)) {
        throw new TypeError(`${nameArr} argument must be an array object!`);
    };

    if (arr.length < minLength) {
        throw new RangeError(
            `${nameArr} must contain at least ${minLength} element(s)`
        );
    }

    if (numericOnly && !arr.every(item => typeof item === 'number' && Number.isFinite(item))) {
        throw new RangeError(
            `every element of ${nameArr} must be a finite numeric value`
        );
    }

    //* 2) Validate k:
    if (typeof k !== 'number' || !Number.isFinite(k)) {
        throw new TypeError(`${nameK} argument must be a finite number`);
    }
}
/*--- End of helper function ----*/

//* similar function of getTwoSum but using the built-in global Map object for the efficient operation:
const getTwoSumMap = (arr, k) => {
    // this function of getTwoSumMap as the name suggests will use the global built-in Map() object for efficent collection and extranction of data:

    // NOTE drop in the validateArrayAndK function to for ehnanced validation which will follow the guideliness of the DRY concepts:
    validateArrayAndK(arr, k, { nameArr: 'arr', nameK: 'k', minLength: 2, numericOnly: true });

    const seen = new Map();

    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]); // log of the elements so far:
        const complement = k - arr[i];

        if (seen.has(complement)) {
            return [complement, arr[i]]
        } else {
            seen.set(arr[i], i);
        };
    }
    return -1;
}

console.log(getTwoSumMap([2, 3, 5, 11, 13, 22, 100], 111));

//* this function uses the sliding window technique but in this case this function uses a Fixed sliding window which is defined in the 2nd argh:
const maxSumFixedWindow = (arr, k) => {
    // strict validation of the array and k argh that is being passed on to the target:
    if (!Array.isArray(arr)) throw new TypeError('arr argh must be an array object!');
    if (!arr.every(item => typeof item === 'number' && Number.isFinite(item))) throw new RangeError('every element of the arr argh must be a finite Number');
    if (arr.length < k) throw new TypeError('arr length property must contain at least k elements!');
    if (typeof (k) !== "number") throw new TypeError('k target argh must be a number object');

    // step 1: compute the initial window sum!
    let windowSum = 0;
    for (let i = 0; i < k; i++) {
        console.log(arr[i]);
        windowSum = windowSum + arr[i];
    }
    
    // grab the max sum so far for the k bound elements gathered in dynamic 'bucket':
    let maxSum = windowSum;

    // step 2: slide the window accross the array:
    for(let right = k; right < arr.length; right++) {
        // subtract  the element leaving the window:
        windowSum = windowSum - arr[right - k];

        // add the element entering the window:
        windowSum = windowSum + arr[right];

        // update the maxSum if needed:
        if (windowSum > maxSum) {
            maxSum = windowSum;
        }
    }
    return maxSum;
}

console.log(maxSumFixedWindow([2, 1, 5, 1, 3, 2], 3));

//* given an array of positive integers and a target sum k, find the length of the smallest contiguous subarray whose sum is greater that or equal to k. If no such subarray exists, return 0.

const minSubarrayLength = (arr, k) => {
    // strict validation of the array using the helper function invoked above:
    validateArrayAndK(arr, k, { nameArr: 'arr', nameK: 'k', minLength: 2, numericOnly: true });

    // Infinity is important since anything compared to Infinity will be of a smaller value that any real integer:
    let left = 0;
    let windowSum = 0;
    let minLength = Infinity;

    for (let right = 0; right < arr.length; right++) {
        windowSum = windowSum + arr[right];

        while (windowSum >= k) {
            let currentLength = right - left + 1;

            if (currentLength < minLength) {
                minLength = currentLength;
            }
            windowSum = windowSum - arr[left];
            left = left + 1;
        }
    }
    if (minLength == Infinity) {
        return 0;
    }
    return minLength;
}

// argh → expected output: 2  
// because the smallest window with sum ≥ 7 is [5, 2]
console.log(minSubarrayLength([2, 1, 5, 2, 3, 2], 7)); 

// NOTE this is a harder version of the above problem which introduces more complexity to the problem at hand:
//* the harder version which works with negative and positive numbers, which is much harder to implement:
const minSubarrayLengthWithNegatives = (arr, k) => {
    // strict validation of the arr argh and k target value argh:
    if (!Array.isArray(arr)) {
        throw new TypeError('arr must be an array!');
    }
    if (!arr.every(n => typeof n === 'number' && Number.isFinite(n))) {
        throw new RangeError('All elements of the arr must be finite numbers!');
    }
    if (typeof (k) !== 'number' || !Number.isFinite(k)) {
        throw new TypeError('k must be a finite number!');
    }

    //* capture the n number equal to arr.length property:
    //* capture prefix which will init a protype array + 1 and filled with 0 akin to dynamic programing:
    const n = arr.length;
    const prefix = new Array(n + 1).fill(0);

    // prefix[i] = sum of arr[0... i - 1]:
    for (let i = 1; i <= n; i++) {
        prefix[i] = prefix[i - 1] + arr[i - 1];
    };

    // deque will the indices of prefix[], prefix indices are increasing:
    // and prefix values at those indices will be strictly increasing:
    const deque = [];
    let minLength = Infinity;
    let bestStart = -1;
    let bestEnd = -1;

    for (let i = 0; i <= n; i++) {
        // try to shrink from the left: while current prefix - smallest prefix >= k:
        while (deque.length > 0 && prefix[i] - prefix[deque[0]] >= k) {
            const startIdx = deque[0];
            const length = i - startIdx;
            if (length < minLength) {
                minLength = length;
                bestStart = startIdx; // subarray starts at this index in arr
                bestEnd = i - 1;      // ends at i - 1 in arr:
            }
            deque.shift()
        }
        // Maintain deque with increasing prefix values:
        while (deque.length > 0 && prefix[i] <= prefix[deque[deque.length - 1]]) {
            deque.pop();
        }
        deque.push(i);
    }
    if (minLength === Infinity) {
        return { length: 0, subarray: [] };
    }
    return {
        length: minLength,
        subarray: arr.slice(bestStart, bestEnd + 1)
    };
}

// examples with negatives:
console.log(minSubarrayLengthWithNegatives([2, -1, 2, 3, -2, 4], 5));
// one valid answer: { length: 2, subarray: [2, 3] } or something similar depending on structure

//^ --- REVIEW Material for the prefix and suffix synthax and logic --- //
//! Prefix and suffix review:
const arrPrefix = [2, 5, 3, 1];

const prefix = [];
let runningSum = 0;

for (let i = 0; i < arrPrefix.length; i++) {
    runningSum += arrPrefix[i];
    prefix[i] = runningSum;
};

console.log(prefix);

//* this function will quickly and dynamically build prefixSum of argh given:
const buildPrefix = (arr) => {
    const prefix = new Array(arr.length).fill(0);
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
        prefix[i] = sum;
    }
    return prefix;
}

console.log(buildPrefix([1, 2, 3]));

//* this function will quickly and dynamically build a suffix counter given argh arr:
const buildSuffix = (arr) => {
    const suffix = new Array(arr.length).fill(0);
    let sum = 0;

    // decrementing loop consider the synthax since to grab the last index we do need arr.length - 1: 
    for (let i = arr.length - 1; i >= 0; i--) {
        sum += arr[i];
        suffix[i] = sum;
    }
    return suffix;
};

console.log(buildSuffix([1, 2, 3]));

//^ --- End of the Review for the prefix and suffix --- //

// you are given an integer of nums. Find every index i such that removing nums[i] makes the sum of all elements to the LEFT equal the sum of all elements to the RIGHT:
// this function requires the O(n) solution that is efficient:
const findBalancedRemovalIndices = (arr) => {
    //* strict validation of the array:
    if (!Array.isArray(arr)) throw new TypeError('arr argh must be array object!');
    if (!arr.every(item => typeof item === 'number' && Number.isFinite(item))) throw new TypeError('every element of the array must be a finite number!');
    if (arr.length < 3) throw new RangeError('arr argh must contain more than 3 elements to be valid!');

    // init the n - length of the sum of the dynamic length number of the array:
    let n = arr.length;

    //* build the prefix and suffix and fill it with the array of the n-length of the Array protoype:
    let prefix = new Array(n).fill(0);
    let suffix = new Array(n).fill(0);

    // step 1: build a prefix sum for the prefix[0] which will equal to arr[0] element value:
    prefix[0] = arr[0];
    for (let i = 1; i < arr.length; i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    };

    // step 2: build a suffix sum for suffix which goes backwards:
    suffix[n - 1] = arr[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        suffix[i] = suffix[i + 1] + arr[i];
    };

    let result = [];

    // check each index:
    for (let i = 0; i < n; i++) {
        let leftSum = 0;

        if (i === 0) {
        } else {
            leftSum = prefix[i - 1];
        }

        let rightSum = 0;

        if (i === n - 1) {
        } else {
            rightSum = suffix[i + 1];
        }

        if (leftSum === rightSum) {
            result.push(i);
        }
    }
    return result;
}

// expected output of this function should be [2]:
console.log(findBalancedRemovalIndices([2, 3, 1, 2, 3]));

