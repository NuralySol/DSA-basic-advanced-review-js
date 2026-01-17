// you are given m x n matrix of integers. Return all the elements of the matrix in spiral order, starting from the top-left corner, and moving.

//* this is a matrix 2D structure of array of arrays akin to the DF in python pandas:
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

//* this is the expetected traversal of the matrix in the spiral order: 
//* expected output: [1, 2, 3, 6, 9, 8, 7, 4, 5]!
// 1 → 2 → 3 ↓
//           6 ↓
//           9 ← 8 ← 7 ↑
//   4
//     5  (center)

const spiralOrder = (matrix) => {
    // this function takes in a matrix for spiral order as illustrated in the above -> diagram:
    // init the initial vars for the argh:

    //* optional validation of the array:
    if (!Array.isArray(matrix) || matrix.length === 0 || !Array.isArray(matrix[0])) {
        throw new TypeError('matrix must be a non-empty 2D array(matrix)!');
    };

    const result = [];

    let top = 0;
    let bottom = matrix.length - 1
    let left = 0;
    let right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {

        // step 1: traverse from left to right:
        for (let col = left; col <= right; col++) {
            result.push(matrix[top][col]);
        };
        top++;

        // step 2: traverse top -> bottom down the right column:
        for (let row = top; row <= bottom; row++) {
            result.push(matrix[row][right]);
        };
        right--;

        // step 3: traverse right -> left across the bottom row:
        if (top <= bottom) {
            for (let col = right; col >= left; col--) {
                result.push(matrix[bottom][col]);
            }
            bottom--;
        }

        // step 4: traverse bottom -> top up the left column:
        if (left <= right) {
            for (let row = bottom; row >= top; row--) {
                result.push(matrix[row][left]);
            }
            left++;
        }
    }
    return result;
}

console.log(spiralOrder(matrix));


//! This function rotates the matrix (2D array) 90 degrees clockwise:

const rotateClockwise = (matrix) => {
    // n <- number of rows within the matrix structure:
    const n = matrix.length;

    // step 1: transpose the matrix:
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
        }
    }

    // step 2: reverse each row:
    for (let i = 0; i < n; i++) {
        matrix[i].reverse();
    }
    return matrix;
}

// invoking the rotateClocwise function call within the console.log for clarity:
console.log(rotateClockwise([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]));

//! Number of Islands is one of the most important matrix problems in leetcode, and programming as it uses the matrix traversal (an important skill i.e. drilling) + DFS/BFS + visited Sets + boundary checks:

const numIslandsDFSrecursive = (grid) => {
    //* basic validation:
    if (!Array.isArray(grid) || grid.length === 0 || !Array.isArray(grid[0])) {
        throw new TypeError('grid argh must be a non-empty 2D array!');
    };

    // init the rows and cols of the matrix structure:
    const rows = grid.length;
    const cols = grid[0].length;

    // tracker for the islandCount inited at 0 default:
    let islandCount = 0;

    //* DFS helper: flood fill from (r, c):
    const dfs = (r, c) => {
        // step 1: stop if out of bounds:
        if (r < 0 || r >= rows || c < 0 || c >= cols) {
            return;
        };

        // step 2: stop if this cell is not land ('1'):
        if (grid[r][c] !== '1') {
            return;
        };

        // step 3: mark this cell as visited by turning it into water ('0'):
        // this 'sinks' the land so we dont have to count it again:
        grid[r][c] = '0';

        // step 4: recursively visit all 4 neighbors (up, down, left, right):
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    };
    // main loop scan the entire grid:
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            // whenever we hit '1' that means we have found the start of NEW island:
            if (grid[r][c] === '1') {
                islandCount += 1;
                dfs(r, c);
            }
        }
    }
    return islandCount;
}

// argh → expected output: 3
console.log(numIslandsDFSrecursive([
    ["1", "1", "0", "0", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "1", "0", "0"],
    ["0", "0", "0", "1", "1"]
]));
