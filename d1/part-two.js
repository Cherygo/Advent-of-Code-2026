import { readFileSync } from 'fs';
const input = readFileSync('input.txt', 'utf-8').trim().split('\n');

function mostOccuring(nums) {
    const distNums = [...new Set(nums)];
    const counts = distNums.map(num => ({
        num,
        count: nums.filter(val => val === num).length
    }));

    return counts.sort((a, b) => b.count - a.count).slice(counts.length - 3, counts.length).map(elem => elem.num);

}
console.log(mostOccuring(input).reduce((res, num) => res * num, 1));

