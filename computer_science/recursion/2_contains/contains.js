
const contains = function(obj, item) {
    for(const key of Object.keys(obj)) {
        if(Object.is(obj[key], item)) return true;
        if(typeof obj[key] !== "object" || obj[key] === null) continue;
        if(contains(obj[key], item)) return true; 
    }
    return false;
};
  
// Do not edit below this line
module.exports = contains;
