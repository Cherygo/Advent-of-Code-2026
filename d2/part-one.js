import { readFileSync } from 'fs';
const input = readFileSync('input.txt', 'utf-8').trim();

// default letters are roygbv and they repeat once you are at the end of it
// so it will be roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv endlessly
// total distance is counted as letters travelled

// we take the position of the letter, check if the next one appears after,
// if not, we reset the word, and add the needed amount to distance travelled.
// If yes - add the difference in length between letter 2 and letter 1

function totalDistanceTravelled(instructions) {
    const sequence = 'roygbv';
    let distance = 0;
    let curPos = 0;

    for (const letter of instructions) {
        const nextPos = sequence.indexOf(letter);
        let steps = nextPos - curPos;

        if (steps <= 0) {
            steps += sequence.length;
        }

        distance += steps;
        curPos = nextPos;
    }
    return distance;
}

console.log(totalDistanceTravelled(input));