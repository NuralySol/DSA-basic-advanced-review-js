//! Array problems from leetcode. 
//^ FUNDEMENTAL review Data Structures and Algorithms, and of the codes and algorithms for the leetcode, the algorithmic solutions must be the most efficient in terms of Big O notation:

// One of the most important and quentessential problems in Computer Science which is the two pointer, of the getTwoSum function:
//! 1. TWO SUM — LC 1:
//* this function takes in array and integer argh:
const twoSum = (arr, k) => {
    //* strict validation of the array and k-target value:
    if (!Array.isArray(arr) || !arr.every(item => typeof item === 'number')) {
        throw new TypeError('arr argh must be an array and must contain numbers');
    };
    if (typeof (k) !== 'number' || !Number.isFinite(k)) {
        throw new TypeError('k type argh must be a finite integer value');
    };
    //^ array must be sorted for this work, this is just in case:
    arr.sort((a, b) => a - b);

    // init the two pointers of the array:
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        const sum = arr[left] + arr[right];
        if (sum === k) {
            // return an object type for better output of the function:
            return {
                values: [arr[left], arr[right]],
                index: [left, right]
            }
        }
        if (sum < k) {
            left++;
        } else {
            right--;
        }
    }
}

console.log(twoSum([2, 7, 11, 15], 9));        // expect [0,1]

//! This function will return the values and indices using the global map object:
const twoSumMap = (arr, k) => {
    //* strict validation of the array and k target value:
    if (!Array.isArray(arr)) throw new TypeError('arr argh must be an array object!');
    if (!arr.every(item => typeof item === 'number' || !Number.isFinite(item))) throw new TypeError('every element within the array must be a finite number value!');
    if (arr.length <= 2) throw new RangeError('array must contain at least 2 elements to be valid');
    if (typeof (k) !== 'number' || !Number.isFinite(k)) throw new TypeError('k must be a finite integer value!');

    // init the map object:
    const seen = new Map();

    // make a traditional loop:
    for (let i = 0; i < arr.length; i++) {
        //* complement calculation includes target - current captured value:
        const complement = k - arr[i];
        if (seen.has(complement)) {
            return [seen.get(complement), i];
        }
        seen.set(arr[i], i)
    }
    // if no two elements that are equal to the sum value return default array []:
    return [];
}

console.log(twoSumMap([3, 2, 4], 6));            // expect [1,2]

//! 2. BEST TIME TO BUY AND SELL STOCK — LC 121:
//! Variation 1: Clean and streamlined -> vanilla
//* this function will return the best time to sell the stock:

const maxProfit = (prices) => {
    if (prices.length === 0) {
        return 0;
    }

    let minPrice = Infinity;
    let maxProfit = 0;

    for (let price of prices) {
        if (price < minPrice) {
            minPrice = price;
        }

        let currentProfit = price - minPrice;

        if (currentProfit > maxProfit) {
            maxProfit = currentProfit;
        }
    }
    return maxProfit;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4]));      // expect 5

//! Variation 2:
//* Using the Math.max global object function call for streamlined operations:
const maxProfitMax = (prices) => {
    let minPrice = Infinity;
    let maxProfit = 0;

    for (let price of prices) {
        // track the lowest buy price so far
        minPrice = Math.min(minPrice, price);
        // compute today's profit if sold today
        const profit = price - minPrice;
        // update best profit using Math.max
        maxProfit = Math.max(maxProfit, profit);
    }
    return maxProfit
}

console.log(maxProfitMax([7, 6, 4, 3, 1]));        // expect 0

//! 3. CONTAINS DUPLICATE — LC 217:
const containsDuplicate = (arr) => {
    let seen = new Set();
    for (let n of arr) {
        if (seen.has(n)) {
            return true;
        } seen.add(n)
    }
    return false;
}

console.log(containsDuplicate([1, 2, 3, 1]));  // expect true
console.log(containsDuplicate([1, 2, 3, 4]));  // expect false

//* this the one liner function that is the same as the above but maybe harder to read:
// NOTE important note the the above version is faster because it stops earlier if the expected output is true:
const containsDuplicateOneLiner = arr => new Set(arr).size !== arr.length;

console.log(containsDuplicateOneLiner([1, 2, 3, 1]));  // expect true

//! 4. PRODUCT OF ARRAY EXCEPT SELF — LC 238
//^ this function needs to be done in O(n) time complexity to be valid:
const productExceptSelf = (arr) => {
    if (!Array.isArray(arr)) throw new TypeError('arr argh must be an array type object!');

    // init the default vars for the function:
    let n = arr.length;
    const result = new Array(n).fill(1);

    // need the prefix counter:
    let prefix = 1;

    // Step 1: build a prefix array
    for (let i = 0; i < n; i++) {
        result[i] = prefix;
        prefix = prefix * arr[i];
    }

    let suffix = 1;
    // Step 2: build a suffix array, this loop is a decreamenter! i-- 
    for (let i = n - 1; i >= 0; i--) {
        result[i] = result[i] * suffix;
        suffix = suffix * arr[i];
    }
    //* return the finished result which is the new prototype array that we have built upon:
    return result;
}
console.log(productExceptSelf([1, 2, 3, 4]));  // expect [24,12,8,6]



//! 5. MAXIMUM SUBARRAY (KADANE) — LC 53:
//* this algorithm is part of the Dynamic Programming which uses Kadane's algorithm:
const maxSubArray = (arr) => {
    // init the default vars for the function, 1st element of the array will be the default counter value:
    let currentSum = arr[0];
    let maxSum = arr[0];

    for (let i = 0; i < arr.length; i++) {
        currentSum = Math.max(arr[i], currentSum + arr[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    // the expected output for this function and this argh should be 6:
    return maxSum;
};

console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // expect 6


//! 6. MAXIMUM PRODUCT SUBARRAY — LC 152:
//* PROMPT -> Given an integer of array of nums, find a contiguous non-empty subarray that has the largest product, and return the product: The subarray [2,3] has product 6.
const maxProduct = (arr) => {
    // init the default counter values for the function, 1st element of the array will be the default counter value!
    let maxEnding = arr[0];
    let minEnding = arr[0];
    let best = arr[0];

    for (let i = 1; i < arr.length; i++) {
        // this tracks a current = element within a loop:
        let current = arr[i];

        // if x is negative, swap because signs flip:
        if (current < 0) {
            [maxEnding, minEnding] = [minEnding, maxEnding];
        }
        maxEnding = Math.max(current, maxEnding * current);
        minEnding = Math.min(current, minEnding * current);

        best = Math.max(best, maxEnding);
    }
    // return the best given the prompt:
    return best;
}

console.log(maxProduct([2, 3, -2, 4]));        // expect 6

//! 7. FIND MINIMUM IN ROTATED SORTED ARRAY — LC 153
//* PROMPT -> given a rotated sorted array of unique integers nums, return minimum element of the array.
// NOTE array is sorted: arr.sort((a, b) => a - b);
const findMin = (arr) => {
    //^ validation of the array argh practice:
    if (!Array.isArray(arr)) throw new TypeError('arr argh must be an array!');
    if (arr.length < 1) throw new RangeError('arr argh must contain at least 1 element!');
    if (!arr.every(n => typeof n === 'number' && Number.isFinite(n))) {
        throw new TypeError('arr argh must contain only finite numbers!');
    }

    //^ init the left and right pointers:
    let left = 0;
    let right = arr.length - 1;

    // while conditional loop within bounds of the left and right:
    while (left < right) {
        // init the midpoint of the array akin to binary search:
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] > arr[right]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    return arr[left];
}

console.log(findMin([3, 4, 5, 1, 2]));          // expect 1

//! 8. SEARCH IN ROTATED SORTED ARRAY — LC 33
//* PROMPT -> You are given an integer array nums sorted in ascending order(with distinct values), then rotated at an unknown pivot. You are also given an integer target. Return the index of target if it exists in nums, otherwise return -1:
const searchRotated = (arr, k) => {
    // init the left and right pointers within bounds:
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        // found target 
        if (arr[mid] === k) {
            return mid;
        }

        // left half is sorted
        if (arr[left] <= arr[mid]) {
            if (arr[left] <= k && k < arr[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        // right half is sorted
        else {
            if (arr[mid] < k && k <= arr[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    return - 1;
}

console.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 0)); // expect 4

//! 9. 3SUM — LC 15:
//* PROMPT -> Given an integer array nums, return all unique triplets [nums[i], nums[j], nums[k]] such that:
// 	•	i != j != k
// 	•	nums[i] + nums[j] + nums[k] === 0

const getThreeSum = (arr) => {
    // sort the array in place ascending:
    arr.sort((a, b) => a - b);
    let result = [];

    for (let i = 0; i < arr.length - 2; i++) {
        if (i > 0 && arr[i] === arr[i - 1]) {
            continue;
        }
        // init the left and right pointers within the array argh:
        let left = i + 1;
        let right = arr.length - 1;

        while (left < right) {
            let sum = arr[i] + arr[left] + arr[right];

            if (sum === 0) {
                // NOTE when pushing the array do not FLATTEN it need be inside the array brackets []:
                result.push([arr[i], arr[left], arr[right]]);
                left++;
                right--;

                while (left < right && arr[left] === arr[left - 1]) {
                    left++; // skip duplicate left:
                }
                while (left < right && arr[right] === arr[right + 1]) {
                    right--; // skip duplicate right:
                }
            } else if (sum < 0) {
                left++; // need a bigger sum:
            } else {
                right--; // need a smaller sum:
            }
        }
    }
    return result;
}

// expect [[-1,-1,2],[-1,0,1]]
console.log(getThreeSum([-1, 0, 1, 2, -1, -4]));

//! 10. CONTAINER WITH MOST WATER — LC 11:
// You’re given an array height where height[i] is the height of a vertical line at index i.Choose two lines at indices i and j (i < j) to form a container with the x-axis. Return the maximum amount of water the container can store.

// NOTE ->Area formula:
// 	•	width = j - i
// 	•	height = min(height[i], height[j])
// 	•	area = width * height
const maxArea = (arr) => {
    let left = 0;
    let right = arr.length - 1;
    let best = 0;

    while (left < right) {
        let width = right - left;
        let h = Math.min(arr[left], arr[right]);
        best = Math.max(best, width * h);

        if (arr[left] < arr[right]) {
            left = left + 1;
        } else {
            right = right - 1;
        }
    }
    return best;
}

console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));  // expect 49

//! 11. TRAPPING RAIN WATER — LC 42:
//* PROMPT -> You are given an array height where height[i] is the elevation at index i (bar widths are 1). Return how much rain water can be trapped after raining. Water at index i is limited by the tallest bar on the left and tallest bar on the right.
// ^ water[i] = max(0, min(maxLeft, maxRight) - height[i]):
// BEST solution -> is Two Pointers (O(n) time, O(1) space):
const trapRainWater = (height) => {
    //* strict validation of the argh:
    if (!Array.isArray(height)) throw new TypeError("height argh must be an array!");
    if (height.length < 3) return 0; // need at least 3 bars to trap water
    if (!height.every(Number.isFinite)) throw new TypeError("height argh must contain only finite numbers!");

    // init the initial vars for the function default values of two pointers, leftMax at 0, rightMax at 0, and water at 0:
    let left = 0;
    let right = height.length - 1;
    let leftMax = 0;
    let rightMax = 0;
    let water = 0;

    // conditional loop while loop:
    while (left < right) {
        if (height[left] <= height[right]) {
            if (height[left] >= leftMax) {
                leftMax = height[left]
            } else {
                water += leftMax - height[left]
            }
            left += 1;
        } else {
            if (height[right] >= rightMax) {
                rightMax = height[right]
            } else {
                water += rightMax - height[right];
            }
            right -= 1;
        }
    }
    return water;
}

console.log(trapRainWater([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])); // expect 6


//! 12. BINARY SEARCH — LC 704: Classic Binary Search algorithm! This works well on sorted arrays, if not then array must be sorted in the first step.
//* PROMPT -> Given an array of integers nums sorted in ascending order and an integer target, return the index of target.

const binarySearch = (arr, k) => {
    // init the left and right pointers for the array argh:
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        // floor it down for consistent since the arrays start at 0 index:
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === k) {
            return mid;
        } else if (arr[mid] < k) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    // if k target found then return -1:
    return - 1;
}
console.log(binarySearch([-1, 0, 3, 5, 9, 12], 9)); // expect 4

//! 13. SLIDING WINDOW MAXIMUM — LC 239
//* PROMPT -> Given an integer array nums and an integer k, return an array of the maximum value in each sliding window of size k. The Window moves one step at a time to the right each time. 
const maxSlidingWindow = (arr, k) => {
    // dequeu stores indices:
    const deque = [];
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        // remove indices that are out of the current window:
        const windowStart = i - k + 1;
        if (deque.length && deque[0] < windowStart) {
            deque.shift()
        }

        // pop smaller values from back (maintain decreasing deque):
        while (deque.length && arr[deque[deque.length - 1]] <= arr[i]) {
            deque.pop();
        }

        // push current index:
        deque.push(i);

        // once window is valid, record max:
        if (i >= k - 1) {
            result.push(arr[deque[0]])
        }
    }
    return result;
}

console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3)); // expect [3,3,5,5,6,7]

//! 14. LONGEST CONSECUTIVE SEQUENCE — LC 128
//* PROMPT -> Given an unsorted integer array nums, return the length of the longest consequtive elements sequence. A sequence must consist of consequetuve integers e.g.(1,2,3,4) and does not need to be contiguous in the array.
const longestConsecutive = (arr) => {
    if (arr.length <= 0) return 0;

    // init the set global object:
    const set = new Set(arr);
    let longest = 0;

    for (let num of set) {
        // only start if num is in the beginning of a sequence:
        if (!set.has(num - 1)) {
            let current = num;
            let length = 1;

            while (set.has(current + 1)) {
                current++;
                length++;
            }
            longest = Math.max(longest, length);
        }
    }
    return longest;
}

console.log(longestConsecutive([100, 4, 200, 1, 3, 2])); // expect 4


// NOTE this is a VALIDATOR function for arr, and maybe k target ARGHs:
//^ --- Special Helper function to validate arr arghs, and k target arghs -- //
const validateArrayAndMaybeK = (
    arr,
    k,
    {
        nameArr = 'arr',
        nameK = 'k',
        minLength = 1,
        numericOnly = true,
        integerOnly = false,
        requireK = false,
        kMustBeInteger = false,
    } = {}
) => {
    //* array validation:
    if (!Array.isArray(arr)) throw new TypeError(`${nameArr} argh must be an array!`);
    if (arr.length < minLength) {
        throw new RangeError(`${nameArr} argh must contain at least ${minLength} elements!`);
    }

    if (numericOnly) {
        const ok = arr.every(n =>
            (integerOnly ? Number.isInteger(n) : typeof n === "number") && Number.isFinite(n)
        );
        if (!ok) throw new TypeError(`${nameArr} argh must contain only finite ${integerOnly ? "integers" : "numbers"}!`);
    }
    // k validation (optional unless requireK is true)
    const hasK = k !== undefined;

    if (requireK && !hasK) {
        throw new TypeError(`${nameK} argh is required!`);
    }

    if (hasK) {
        if (!Number.isFinite(k)) throw new TypeError(`${nameK} argh must be a finite number!`);
        if (kMustBeInteger && !Number.isInteger(k)) {
            throw new TypeError(`${nameK} argh must be an integer!`);
        }
    }
}
//* --- END OF VALIDATOR FUNCTION --- *//

//! 15. SUBARRAY SUM EQUALS K — LC 560:
// Count how many contiguous subarrays sum to k. 

const subarraySum = (arr, k) => {
    // correct validatio of the array and k target:
    validateArrayAndMaybeK(arr, k, {
        minLength: 1,
        requireK: true
    });

    let count = 0
    let prefixSum = 0;

    const map = new Map();
    map.set(0, 1) // base case: empty prefix:

    for (let num of arr) {
        prefixSum += num;

        // check if a previous prefixSum - k, exists!
        if (map.has(prefixSum - k)) {
            count += map.get(prefixSum - k)
        }

        // record current prefixSum:
        map.set(prefixSum, (map.get(prefixSum) || 0) + 1);
    }
    return count;
}

console.log(subarraySum([1, 1, 1], 2));       // expect 2
