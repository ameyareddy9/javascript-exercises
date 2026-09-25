const sumAll = function(a, b) {
    if(!Number.isInteger(a) || !Number.isInteger(b) || a <= 0 || b <= 0) return "ERROR";
    const mx = Math.max(a, b);
    const mn = Math.min(a, b);

    return mx * (mx + 1) / 2 - (mn - 1) * mn / 2;
};

// Do not edit below this line
module.exports = sumAll;
