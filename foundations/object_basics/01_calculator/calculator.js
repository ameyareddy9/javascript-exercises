const add = function(a, b) {
  return a + b;
};

const subtract = function(a, b) {
	return a - b;
};

const sum = function(a) {
	return a.reduce((acc, item) => acc + item, 0);
};

const multiply = function(a) {
  return a.reduce((acc, item) => acc * item, 1);
};

const power = function(b, e) {
	return b ** e;
};

const factorial = function(n) {
	let ans = 1, mul = 1;
  for(let i = 0; i < n; ++i) {
    ans *= mul;
    mul++;
  }
  return ans;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
