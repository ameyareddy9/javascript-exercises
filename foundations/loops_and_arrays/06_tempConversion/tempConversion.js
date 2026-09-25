const convertToCelsius = function(T) {
  const F = Number(((T - 32) * 5 / 9).toFixed(1));
  return Number.isInteger(F) ? Math.trunc(F) : F;
};

const convertToFahrenheit = function(T) {
  const C = Number((9 * T / 5 + 32).toFixed(1));
  return Number.isInteger(C) ? Math.trunc(C) : C;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
