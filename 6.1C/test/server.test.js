const { expect } = require('chai');
const app = require('../server');

describe('Addition API', function () {

    let server;
    let baseUrl;

    // Start server before testing
    before(function (done) {
        server = app.listen(0, function () {
            baseUrl = `http://localhost:${server.address().port}`;
            done();
        });
    });

    // Close server after testing
    after(function (done) {
        server.close(done);
    });

    // Test 4: Valid API request
    it('should return the correct sum of two numbers', async function () {
        const response = await fetch(`${baseUrl}/add?num1=5&num2=3`);
        const result = await response.text();

        expect(response.status).to.equal(200);
        expect(result).to.equal('The sum of 5 and 3 is: 8');
    });

});