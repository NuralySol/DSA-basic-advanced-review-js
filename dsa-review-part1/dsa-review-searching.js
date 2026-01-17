//! Searching algorithms are important tools in any operation which may or may not invole a large data set, one of the most fundemental searching algorithms when searching a single element in a SORTED array is binary search which works akin to a phonebook discarding halve and looking into the halve where it knows the element must be there since the iterable is SORTED <- IMPORTANT:

//* Array validation if the array is sorted in the ***Ascending*** order or not:
// NOTE helper function with a boolean return true or false:
// TODO This function can be expanded to make it more robust Ascension and/or descending order:
const isSortedAscending = (arr) => {
    if (!Array.isArray(arr)) throw new TypeError("arr must be an array");
    if (arr.length === 0) throw new RangeError("arr cannot be empty");

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < arr[i - 1]) {
            throw new Error("Array must be sorted ascending");
        }
    }
    return true;
};

// binarySearch function which assumes that the array is already sorted:
const binarySearch = (arr, k) => {
    isSortedAscending(arr) 
    // init the two pointers of the array object:
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        // NOTE mid is an index address NOT an element in of itslef to access it use arr[mid]:
        if (arr[mid] === k) {
            //* a more complete return using the object format:
            return {
                index: mid,
                value: arr[mid]
            }
        // found in the right most bound:
        } else if (arr[mid] < k) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    // else return -1 i.e. no element has been found in the iterable:
    return -1; 
}

console.log(binarySearch([1, 3, 5, 11, 15, 17, 20, 22], 20));
