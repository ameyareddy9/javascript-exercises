const factorial = function(n) {
    if (!Number.isInteger(n) || n < 0) return undefined;
    console.log(n);
    if(n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
};

console.log(factorial(6));

// Do not edit below this line
module.exports = factorial;