const removeFromArray = function(arr, ...restArguments) {
    return arr.filter(num => !restArguments.includes(num));
};

// Do not edit below this line
module.exports = removeFromArray;
