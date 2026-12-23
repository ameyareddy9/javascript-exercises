
const totalIntegers = function(container) {
  if (typeof container !== "object" || container === null) {
    return undefined;
  }

  let count = 0;

  for (const value of Object.values(container)) {
    if (Number.isInteger(value)) {
      count += 1;
    } else if (typeof value === "object" && value !== null) {
      count += totalIntegers(value);
    }
  }

  return count;
};


  
// Do not edit below this line
module.exports = totalIntegers;
