
function findKthPositive(arr, k) {
    let count = 0;

    for (let i = 1; ; i++) {
        if (!arr.includes(i)) {
            count++;
        }

        if (count === k) {
            return i;
        }
    }
}

const x = [1, 2, 3, 4];
console.log(findKthPositive(x, 2));