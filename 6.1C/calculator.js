// Function to add two numbers
function add(num1, num2) {
    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        throw new Error("Invalid input");
    }

    return num1 + num2;
}

module.exports = { add };