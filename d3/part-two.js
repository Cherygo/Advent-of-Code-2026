import { readFileSync } from 'fs';
const input = readFileSync('input.txt', 'utf-8').trim();

function findAllSquares(input) {
    const grid = input.split(/\r?\n/);
    const points = [];
    let count = 0;

    //collect all # to have their coordinates
    for (let row = 0; row < grid.length; row++) {
        for (let col = 0; col < grid[row].length; col++) {
            if (grid[row][col] === '#') points.push({ row, col });
        }
    }

    for (const pointA of points) {
        for (const pointB of points) {
            if (pointA === pointB) continue;
            // down -> row diff
            // right -> col diff
            const down = pointB.row - pointA.row;
            const right = pointB.col - pointA.col;

            // "?." avoid out of bounds error
            // make opposite coordinates to align the other two points to form a square
            const pointC = grid[pointB.row + right]?.[pointB.col - down];
            const pointD = grid[pointA.row + right]?.[pointA.col - down];

            // square check
            if (pointC === "#" && pointD === "#") {
                count++;
            }
        }
    }
    // divide by 4 since we count # 4 times per square
    return count / 4;
}

console.log(findAllSquares(input));