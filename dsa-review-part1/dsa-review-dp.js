//! Dynamic Programming is a one of the most powerful tools in solving complex algorithms and each problem is sequented into parts for easier solution, and importantly for more efficient solution.
//* DP = Recursion + Caching + Optimal substructure:

//* One of the classic is fibonaci sequence:
const fiboMemo = (n, memo = {}) => {

    if (n in memo) {
        return memo[n];
    }
    if (n <= 1) {
        return n;
    }
    memo[n] = fiboMemo(n - 1, memo) + fiboMemo(n - 2, memo);
    return memo[n]
}

console.log(fiboMemo(10));

//! This is the fastest known algorithm in solving the fibonacci sequence called Fast Doubling Fibonacci Algorithm, the fastest possible O(log n):
const fibFastDoubling = (n) => {
    // base case for the fibo:
    if (n === 0) return [0, 1];

    const [a, b] = fibFastDoubling(Math.floor(n / 2));
    //* a = F(k), b = F(k+1):

    const c = a * (2 * b - a); // F(2k);
    const d = a * a + b * b;   // F(2k + 1);

    if (n % 2 === 0) {
        return [c, d]; // (F(2k), F(2k+1))
    } else {
        return [d, c + d];  // (F(2k+1), F(2k+2))
    }
};
// wrapper to return only f(n):
function fib(n) {
    return fibFastDoubling(n)[0];        
}

console.log(fib(10));  // 55

//! Bonus: BigInt Version (for extremely large fibonacci numbers): since JS breaks at n = 78. This version supports 'unlimited' Fibonacci numbers:

// NOTE this function is used for BigInt numbers:
const fibFastDoublingBig = (n) => {
    if (n === 0n) return [0n, 1n];

    const [a, b] = fibFastDoublingBig(n / 2n);

    const c = a * (2n * b - a);
    const d = a * a + b * b;

    if (n % 2n === 0n) {
        return [c, d];
    } else {
        return [d, c + d];
    }
}

// NOTE this function uses a BigIng constructor method in order to handle large numbers that are usually out of bounds for the 'regular' fibo:
function fibBig(n) {
    return fibFastDoublingBig(BigInt(n))[0];
}

console.log(fib(200));

//! You are climbing a staircase with n steps. Each time you can climb 1 step or 2 steps.Return the number of distinct ways to reach the top of the staircase.
// Input: n = 3
// Output: 3
// Explanation:
// 1 + 1 + 1
// 1 + 2
// 2 + 1

// NOTE there is a Top-Down solution to this problem which is (Memoization) DP:
//* Bottom - Up solution is preferred in interviews:
const climbStairs = (n) => {
    if (typeof (n) !== 'number') throw new TypeError('n argh must be a number!');
    if (n <= 2) {
        return n;
    };

    let dp = new Array(n + 1).fill(0);

    dp[1] = 1;
    dp[2] = 2;

    for (let i = 3; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n]
}

console.log(climbStairs(3));

// TODO finish the below algoritms for the DP problems:
// 3. Min Cost Climbing Stairs
// 4. Coin Change (ways + min coins)
// 5. House Robber I
// 6. House Robber II
// 7. House Robber III (tree DP)
// 8. Longest Increasing Subsequence
// 9. Longest Common Subsequence
// 10. Edit Distance
// 11. Partition Equal Subset Sum
// 12. 0/1 Knapsack
// 13. Unique Paths
// 14. Unique Paths with Obstacles
// 15. Maximum Subarray (Kadane)
// 16. Longest Palindromic Subsequence
// 17. Palindromic Substrings