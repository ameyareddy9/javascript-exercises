const palindromes = function (a) {

    const alphanumerical = 'abcdefghijklmnopqrstuvwxyz0123456789';

    const clean = a.toLowerCase()
                   .split('')
                   .filter(item => alphanumerical.includes(item))
                   .join('');

    const reverse = clean.split('').reverse().join('');

    return clean === reverse;
};

// Do not edit below this line
module.exports = palindromes;
