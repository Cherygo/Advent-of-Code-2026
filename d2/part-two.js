import { readFileSync } from 'fs';
const input = readFileSync('input.txt', 'utf-8').trim();

// requires reorganising the letters, so the sequence is AS LONG AS POSSIBLE
// Example: rorbo -> rrboo

// rvbgyo, because think of the word is a SEQUENCE OF THAT WORD
// i spent 30 minutes figuring this out... HFS
function sortLettersDistanceTravelled(input) {
    const order = 'rvbgyo';
    const distinctLetters = [...new Set(input)];
    const letterCounted = distinctLetters.map(letter => ({
        letter,
        count: input.split('').filter(val => val === letter).length
    }));

    const sorted = letterCounted.sort((a, b) => order.indexOf(a.letter) - order.indexOf(b.letter));
    console.log(sorted.flatMap(elem => Array(elem.count).fill(elem.letter)).join(''));
    return sorted.flatMap(elem => Array(elem.count).fill(elem.letter));
}

function totalDistanceTravelled(instructions) {
    const sequence = 'roygbv';
    const sorted = sortLettersDistanceTravelled(instructions);
    let distance = 0;
    let curPos = 0;

    for (const letter of sorted) {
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