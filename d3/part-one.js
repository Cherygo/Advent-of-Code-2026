import { readFileSync } from 'fs';
const input = readFileSync('input.txt', 'utf-8').trim();

function findSquares(input) {
    const grid = input.split(/\r?\n/);
    let count = 0;

    for (let row = 0; row < grid.length; row++) {
        for (let col = 0; col < grid[row].length; col++) {
            if (grid[row][col] !== '#') continue;

            for (let size = 1; size + row < grid.length && size + col < grid[row].length; size++) {
                const topRight = grid[row][col + size];
                const botLeft = grid[row + size][col];
                const botRight = grid[row + size][col + size];

                if (topRight === '#' && botLeft === '#' && botRight === '#') {
                    count++;
                }
            }
        }
    }

    return count;
}

console.log(findSquares(input));