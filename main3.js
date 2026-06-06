function countNumber(num) {
    if (num < 10) {
        return `1 cifra`;
    } else if (num < 100) {
        return `2 cifre`;
    } else if (num < 1000) {
        return `3 o più cifre`;
    } else if (num < 10000) {
        return `4 o più cifre`;
    } else {
        return `numero troppo grande`;
    }
}


console.log(countNumber(1010));