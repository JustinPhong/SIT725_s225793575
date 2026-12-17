const { expect } = require('chai');
const { add } = require('../calculator');

describe('Addition Function', function () {

    // Test 1: Valid input
    it('should correctly add two positive numbers', function () {
        const result = add(5, 3);
        expect(result).to.equal(8);
    });

    // Test 2: Invalid input
    it('should throw an error for non-numeric input', function () {
        expect(() => add('abc', 3)).to.throw('Invalid input');
    });

    // Test 3: Edge case
    it('should return the same number when adding zero', function () {
        const result = add(5, 0);
        expect(result).to.equal(5);
    });

});