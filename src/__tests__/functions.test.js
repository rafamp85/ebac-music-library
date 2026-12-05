const { sumArray, countWords, findMax, isDivisible } = require('../functions/functions');

describe('sumArray', () => {
  it('should return the sum of all elements in an array', () => {
    expect(sumArray([1, 2, 3, 4, 5])).toEqual(15);
  });

  it('should return the sum of all elements in an array with negative numbers', () => {
    expect(sumArray([-1, -2, -3, -4, -5])).toEqual(-15);
  });

  it('should return 0 for an empty array', () => {
    expect(sumArray([])).toEqual(0);
  });

  it('should return the sum of all elements in an array that includes 0', () => {
    expect(sumArray([0, 1, 2, 3, 4])).toEqual(10);
  });
});

describe('countWords', () => {
  it('should return the number of words in a string', () => {
    expect(countWords('Hello, my dog is cute')).toEqual(5);
  });

  it('should return the number of words in a string with spaces at the beginning and end', () => {
    expect(countWords('   Hello, my dog is cute   ')).toEqual(5);
  });

  it('should return 0 for an empty string', () => {
    expect(countWords('')).toEqual(0);
  });

  it('should return the number of words in a string with multiple spaces between words', () => {
    expect(countWords('Hello,   my   dog   is   cute')).toEqual(5);
  });
});

describe('findMax', () => {
  it('should return the maximum value in an array with positive numbers', () => {
    expect(findMax([1, 2, 3, 4, 5])).toBe(5);
  });

  it('should return the maximum value in an array with negative numbers', () => {
    expect(findMax([-1, -2, -3, -4, -5])).toBe(-1);
  });

  it('should return undefined for an empty array', () => {
    expect(findMax([])).toBeNull();
  });

  it('should return the same value for all elements in the array', () => {
    expect(findMax([3, 3, 3, 3, 3])).toBe(3);
  });
});

describe('isDivisible', () => {
  it('should return true if a number is divisible by another number', () => {
    expect(isDivisible(10, 2)).toBe(true);
  });

  it('should return false if a number is not divisible by another number', () => {
    expect(isDivisible(10, 3)).toBe(false);
  });

  it('should return "No se puede dividir entre cero" if the divisor is 0', () => {
    expect(isDivisible(10, 0)).toBe('No se puede dividir entre cero');
  });

  it('should return true if a negative number is divisible by another negative number', () => {
    expect(isDivisible(-10, -2)).toBe(true);
  });
});