//! This is a combination of the basic and the advanced review of the DSA algorithms, and the concepts pertaining to that.
//! Practice Run with getTwoSum function, which involved two-pointer technique:

//^ Create a validation function which validation argh and is flexible depending on the inputs given:

//* NOTE Helper function: 
//* This is a memoized function:
const validateArrayAndK = (arr, k, options = {}) => {
    //* This function gives options on validating 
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

const getTwoSum = (arr, k) => {
    //* strict validation of the array argh and k target numeric whole value:
    //* call in the function which is a helper function to check for validation:
    validateArrayAndK(arr, k, { minLength: 2, requireK: true });

    //! just in case sort the array if the array is not sorted:
    arr = [...arr].sort((a, b) => a - b); // copy + sort

    // init the vars for the two pointers:
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        const sum = arr[left] + arr[right];
        if (sum === k) {
            return [arr[left], arr[right]];
        } else if (sum < k) {
            left++;
        } else {
            right--;
        }
    }
    return 'no two elements equal to sum k target!';
}

//* the arghs being passed in are the array argh and the integer whole value, that sums to two elements of the array argh object:
console.log(getTwoSum([1, 2, 5, 7, 9], 11));

//! getTwoSum function using the map global object:
const getTwoSumMap = (arr, k) => {
    // pass in the validation function which is the helper function:
    validateArrayAndK(arr, k, { minLength: 2, requireK: true });

    let seen = new Map();

    for (let i = 0; i < arr.length; i++) {
        const complement = k - arr[i];
        if (seen.has(complement)) {
            return [complement, arr[i]];
        } else {
            seen.set(arr[i], i)
        }
    }
    return null;
}

// invoke the function:
console.log(getTwoSumMap([1, 2, 3, 5, 7], 9));

//! Longest Substring without repeating characters:
//^ The below is the dynamic sliding window technique, the window changes within the runtime, you expand the window when possible, you shrink the window only when a rule is violated.
const lengthOfLongestSubstring = (str) => {
    // validate the str argh that is being passed it:
    if (typeof (str) !== 'string') throw new TypeError('str argh must be a string object');

    //* inititate the initial default values this function works best with the Set() global object:
    let set = new Set();
    let left = 0;
    let best = 0;

    for (let right = 0; right < str.length; right++) {
        while (set.has(str[right])) {
            set.delete(str[right]);
            left++;
        }
        set.add(str[right]);
        best = Math.max(best, right - left + 1);
    }
    return best;
}

console.log(lengthOfLongestSubstring("abcabcbb")); // 3

//! Fixed sliding window pattern,
// NOTE this will return a float argh in this case only:
// Find the maximum average value of any contiguous subarray of length k.
// Return the maximum average.
const findMaxAverage = (arr, k) => {
    // validate the array and the k argh of the algoritmic functions:
    if (!Array.isArray(arr)) throw new TypeError("arr argh must be an array!");
    if (!Number.isInteger(k) || k <= 0) throw new TypeError("k argh must be a positive integer!");
    if (arr.length < k) throw new RangeError("arr argh must contain at least k elements!");

    // this will capture the windowSum maximum so far for the algorithm to function:
    let windowSum = 0;

    // initial window:
    for (let i = 0; i < k; i++) {
        windowSum += arr[i];
    }

    // maxSum so far
    let maxSum = windowSum;

    // slide the window:
    for (let right = k; right < arr.length; right++) {
        windowSum += arr[right];
        windowSum -= arr[right - k];
        maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum / k;
}

console.log(findMaxAverage([1, 12, -5, -6, 50, 3], 4)); // 12.75:

//! binary search is the classic and the most important, algorithms that exists:
const binarySearch = (arr, k) => {
    //^ This to make sure that the array is sorted, a fail safe mechanism since the binary search only works on the sorted arrays, classic analogy being the phonebook which is always in the alphabetical order:
    arr = [...arr].sort((a, b) => a - b);
    // --- NOTE the above only matters if the array is not sorted -- //

    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === k) {
            //* you can return as the object for a cleaner return:
            return {
                index: mid,
                value: arr[mid]
            }
        } else if (arr[mid] < k) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}

console.log(binarySearch([1, 3, 5, 11, 13, 15, 100, 111], 100))

// This is a better implementation if you want MORE randomness than Math.random:
const fisherYatesShuffle = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
};

// an example of the Fisher Yates sort. 
console.log(fisherYatesShuffle([1, 3, 56, 11, 123]));

// TODO do more practice of the JS fundemental and the advanced ideas and concepts of the algorithms and JS coding language.