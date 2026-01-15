import { divide } from '../src/calculator.js';

describe('Calculator divide function', () => {
    
    // 1. Positive Test: Valid division
    test('should return correct result for valid numbers', () => {
        expect(divide(10, 2)).toBe(5);
    });

    // 2. Negative Test: Division by zero
    test('should throw RangeError when dividing by zero', () => {
        expect(() => divide(10, 0)).toThrow(RangeError);
        expect(() => divide(10, 0)).toThrow("Division by zero is not allowed");
    });

    // 3. Negative Test: Invalid input (String)
    test('should throw TypeError when inputs are not numbers', () => {
        expect(() => divide("10", 2)).toThrow(TypeError);
        expect(() => divide("10", 2)).toThrow("Both arguments must be numbers");
    });

    // 4. Negative Test: Invalid input (NaN)
    test('should throw TypeError when input is NaN', () => {
        expect(() => divide(NaN, 2)).toThrow(TypeError);
        expect(() => divide(NaN, 2)).toThrow("Arguments cannot be NaN");
    });

    // 5. Negative Test: Missing arguments (Undefined)
    test('should throw TypeError when arguments are missing', () => {
        expect(() => divide(10)).toThrow(TypeError); // Second arg is undefined
    });
});