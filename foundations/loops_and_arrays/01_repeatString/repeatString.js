const repeatString = function(str, num) {
    if(num < 0) return `ERROR`;
    let ans = ``;
    while(num--) {
        ans += str;
    }
    return ans;
};

// Do not edit below this line
module.exports = repeatString;
