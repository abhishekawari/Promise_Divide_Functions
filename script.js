// Promise-based division function
const divideNumbers = (num1, num2) => {
    return new Promise((resolve, reject) => {

        if (num2 === 0) {
            reject("Division by zero is not allowed.");
        } else {
            resolve(num1 / num2);
        }

    });
};

// Calculate division using input values
function calculateDivision() {

    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);

    if (
        document.getElementById("num1").value === "" ||
        document.getElementById("num2").value === ""
    ) {
        document.getElementById("result").innerText =
            "Please enter both numbers.";
        return;
    }

    divideNumbers(num1, num2)
        .then(result => {
            document.getElementById("result").innerText =
                "Result: " + result;
        })
        .catch(error => {
            document.getElementById("result").innerText =
                "Error: " + error;
        });
}

// Run five test cases
function runTests() {

    const testCases = [
        [10, 2],
        [20, 4],
        [15, 3],
        [100, 5],
        [10, 0]
    ];

    const output = document.getElementById("testResults");
    output.innerHTML = "";

    testCases.forEach(([a, b]) => {

        divideNumbers(a, b)
            .then(result => {
                output.innerHTML +=
                    `<div class="test-item">
                    ${a} / ${b} = ${result} (Success)
                    </div>`;
            })
            .catch(error => {
                output.innerHTML +=
                    `<div class="test-item">
                    ${a} / ${b} = Error: ${error}
                    </div>`;
            });

    });
}