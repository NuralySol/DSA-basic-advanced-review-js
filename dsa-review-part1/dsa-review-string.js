//! Strings are imutable primitive objects in many fundemental programming languages but they do share some methods and properites with other iterables most notable being the arrays i.e. length property and strings do have indices like arrays which does make them iterable:

// This function will use the sliding window technique with Set to find the (Longest Unique Substring within the given argh string object):
// NOTE this is a dynamic sliding window instead a fixed one:
const longestUniqueSubstring = (str) => {
    // init the needed vars:
    const set = new Set();
    let left = 0;
    let maxLen = 0;
    let besStart = 0;

    for (let right = 0; right < str.length; right++) {
        while (set.has(str[right])) {
            set.delete(str[left]);
            left++;
        };
        set.add(str[right]);

        // check if window is better:
        if (right - left + 1 > maxLen) {
            maxLen = right - left + 1;
            besStart = left;
        }

    }
    //* in order to acces the substring the operation must be performed outside the scope of the loop logic since this is a completely seperate operation and then combine it in an object format for a neat return:
    const substring = str.slice(besStart, besStart + maxLen);

    return {
        length: maxLen,
        substring: substring
    }
}

console.log(longestUniqueSubstring("abcabcbb")); // the expected output is 3 (abc):


//! Longest Substring with at Most K distinct characters. Given a string s and an integer k, return the length of the longest substring that contains at most k distinct characters.
// NOTE practice the this algorithm and all the required concepts that make this algorithm what it is: 
// TODO Practice -> 1: Sliding Window Technique (Dynamic Window), 2: Frequency Counting / Hash Map Usage 3: Maintaining Window Validity 4: Two Pointer technique 5: DRY (Do Not Reapet Yourself) 
const longestSubstringKDistinct = (s, k) => {
    //* basic validation:
    if (typeof s !== 'string') {
        throw new TypeError('s argh must be a string!');
    }
    if (typeof k !== 'number' || !Number.isInteger(k)) {
        throw new TypeError('k argh must be an integer!');
    }
    if (k <= 0 || s.length === 0) {
        return 0;
    }

    // freq map to track counts of each character in the current window
    const freq = new Map();

    let left = 0;             // left pointer of sliding window
    let maxLen = 0;           // track max window length found so far

    // expand the window with right pointer
    for (let right = 0; right < s.length; right++) {
        const charRight = s[right];

        // add/update the freq of the right char
        freq.set(charRight, (freq.get(charRight) || 0) + 1);

        // if we have more than k distinct chars, shrink from the left
        while (freq.size > k) {
            const charLeft = s[left];
            const countLeft = freq.get(charLeft);

            if (countLeft === 1) {
                freq.delete(charLeft);    // remove char entirely if count goes to 0
            } else {
                freq.set(charLeft, countLeft - 1);
            }

            left += 1; // shrink window from the left side
        }

        // window [left..right] is now valid: at most k distinct chars
        const currentLen = right - left + 1;
        if (currentLen > maxLen) {
            maxLen = currentLen;
        }
    }
    // return the finished picture:
    return maxLen;
};

// argh → expected output: 3
// Input:  s = "eceba", k = 2
// Output: 3
// Explanation: "ece" has 2 distinct characters.
console.log(longestSubstringKDistinct("eceba", 2));

//!	Longest Repeating Character Replacement (LC 424):
//* PROMPT -> You are given a string s and integer k. You can choose any character in the string and replace it with any other uppercase English letter at most k times. Return the length of the longest substring that can be made of the same character afer at most k replacements.
const characterReplacement = (s, k) => {
    if (typeof (s) !== 'string') throw new TypeError('s argh must be a string type');
    if (!Number.isInteger(k) || k < 0) throw new TypeError('k argh must be a non-negative integer value');

    //* this array prototype simulates 26 letters of the english alphabet with the default values of 0. CONTAINS 26 elements:
    const freq = new Array(26).fill(0)

    let left = 0;
    let maxFreq = 0;
    let best = 0;

    for (let right = 0; right < s.length; right++) {
        const idxRight = s.charCodeAt(right) - 65; // 'A' == 65:
        freq[idxRight]++;
        maxFreq = Math.max(maxFreq, freq[idxRight]);

        while ((right - left + 1) - maxFreq > k) {
            const idxLeft = s.charCodeAt(left) - 65;
            freq[idxLeft]--;
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}

console.log(characterReplacement("ABAB", 2));      // expect 4

// ! Minimum Window Substring (LC 76) → HARD:
//* PROMPT -> Return the smallest substring of s that contains all the characters of t, including duplicates. If there is no such substring, return an empty string "".
const minWindow = (s, t) => {
    //* Strict validation of s string and t string arghs:
    if (typeof s !== 'string') throw new TypeError('s argh must be a string');
    if (typeof t !== 'string') throw new TypeError('t argh must be a string');
    if (t.length === 0) return '';
    if (s.length === 0 || t.length > s.length) return '';

    //* builing the freq map for t:
    // NOTE the below is the important synthax in building the map frequency map:
    const need = new Map();
    for (let ch of t) {
        need.set(ch, (need.get(ch) || 0) + 1);
    };

    const window = new Map();
    const required = need.size; // need.size is the property of Map global object:
    let formed = 0;

    let left = 0;

    //* best window tracking:
    let bestLen = Infinity;
    let bestStart = 0;

    for (let right = 0; right < s.length; right++) {
        const ch = s[right];
        window.set(ch, (window.get(ch) || 0) + 1);

        // if this char is needed and we just met its required count
        if (need.has(ch) && window.get(ch) === need.get(ch)) {
            formed++;
        };

        // shrink while valid:
        while (formed === required) {
            const len = right - left + 1;
            if (len < bestLen) {
                bestLen = len;
                bestStart = left;
            }
            const leftCh = s[left];
            window.set(leftCh, window.get(leftCh) - 1);

            // if we drop below what we need, window becomes invalid:
            if (need.has(leftCh) && window.get(leftCh) < need.get(leftCh)) {
                formed--;
            };
            left++;
        }
    }
    return bestLen === Infinity ? '' : s.slice(bestStart, bestStart + bestLen);
}

console.log(minWindow("ADOBECODEBANC", "ABC")); // expect "BANC"

//!	Permutation in String (LC 567)
//* Given two strings s1 and s2, return true if s2 contains a permutations of s1:
//* In other words, return true if there exists a substring of s2 with length of s1.length that has the same character counts as s1. Otherwise return false.

// Example: s1 = "ab", s2 = "eidbaooo" → true (because "ba" is in s2)
// OR: s1 = "ab", s2 = "eidboaoo" → false

//* NOTE this is a helper function arraysEqual which compares “Do these two arrays contain the same values at every index?”
const arraysEqual = (a, b) => {
    for (let i = 0; i < 26; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
};

//^ this function checks if one string argh is a substring in exact order in anoter string:
const checkInclusion = (s1, s2) => {
    // making sure that s1.length is Not larger than s2 string:
    if (s1.length > s2.length) {
        return false;
    };

    let need = new Array(26).fill(0);
    let window = new Array(26).fill(0);

    for (let ch of s1) {
        need[ch.charCodeAt(0) - 97]++; // 'a' = 97:
    };

    // build initial window of size len(s1):
    for (let i = 0; i < s1.length; i++) {
        window[s2.charCodeAt(i) - 97]++;
    };

    //* need to make sure to call the helper function defined earlier:
    if (arraysEqual(window, need)) return true;

    let left = 0;
    for (let right = s1.length; right < s2.length; right++) {
        // add new char to window:
        window[s2.charCodeAt(right) - 97]++;

        // remove old char from window:
        window[s2.charCodeAt(left) - 97]--;
        left++;

        if (arraysEqual(window, need)) return true;
    }
    // otherwise return false:
    return false;
}

console.log(checkInclusion("ab", "eidbaooo")); // true

//! Find All Anagrams in a String (LC 438)
//* Given two strings s and p, return an array of all the start indices of p's anagrams in s. An anagram is formed by rearranging letters of p (same character count). The answer can be returned in any order.
// Example: s = "cbaebabacd", p = "abc" → [0, 6]
const findAnagrams = (s, p) => {
    //* we need to create 2 array protypes:
    const need = new Array(26).fill(0);
    const window = new Array(26).fill(0);
    const result = [];

    // build need couts from p:
    for (const ch of p) {
        need[ch.charCodeAt(0) - 97]++;
    };

    // initial window of size p.length:
    for (let i = 0; i < p.length; i++) {
        window[s.charCodeAt(i) - 97]++;
    };

    //* invoke the helper function defined earlier -> arraysEqual:
    if (arraysEqual(window, need)) result.push(0);

    let left = 0;

    // slide window across s:
    for (let right = p.length; right < s.length; right++) {
        window[s.charCodeAt(right) - 97]++; // add right:
        window[s.charCodeAt(left) - 97]--; // remove left:
        left++;

        if (arraysEqual(window, need)) {
            result.push(left) // need window start index:
        }
    };
    // return the finished result:
    return result;
}

console.log(findAnagrams("cbaebabacd", "abc")); // [0, 6]

//! Substrings containing all K characters.
//* Given a string s and a set of k required characters req(size k), count how many substrings of s contain all characters in req at least once. 
/**
 * Sliding window algorithm.
 * Counts substrings containing all required characters.
 * Time: O(n), Space: O(k)
 */
const countSubstringsContainingAllRequired = (s, req) => {
    //* strict validation of the s, req set argh:
    if (typeof (s) !== 'string') throw new TypeError('s argh must be a string');
    if (!(req instanceof Set)) throw new TypeError("req argh must be a Set of characters!");
    if (req.size === 0) return 0;

    const need = new Map();
    for (const ch of req) need.set(ch, 1); // each required char needed at least once:

    const window = new Map();
    const required = need.size;
    let formed = 0;

    let left = 0;
    let total = 0;

    for (let right = 0; right < s.length; right++) {
        const ch = s[right];
        window.set(ch, (window.get(ch) || 0) + 1);

        if (need.has(ch) && window.get(ch) === 1) {
            formed++;
        };

        while (formed === required) {
            total += (s.length - right);

            const leftCh = s[left];
            window.set(leftCh, window.get(leftCh) - 1);

            if (need.has(leftCh) && window.get(leftCh) === 0) {
                formed--;
            }
            left++;
        }
    }
    return total;
}

console.log(countSubstringsContainingAllRequired("abcabc", new Set(["a", "b", "c"]))); // 10
//! ---- SUMMARY — Substrings Containing All Required Characters --- ! //
// SUMMARY — Substrings Containing All Required Characters
//
// Pattern: Sliding Window (expand right, shrink left)
//
// Core idea:
// Once a window contains all required characters,
// EVERY extension of that window to the right is also valid.
//
// Key variables:
// - need: required character set/count
// - window: current window character counts
// - formed: how many required characters are satisfied
// - required: total required characters
//
// When formed === required:
// - current window [left..right] is valid
// - add (s.length - right) substrings at once
// - then shrink from the left to find new valid windows
//
// Why total += (s.length - right):
// - counts all substrings starting at left
//   and ending at right, right+1, ..., end
//
// Time:  O(n)
// Space: O(k)  (k = number of required characters)