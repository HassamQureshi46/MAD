// Task 1

function add(a, b) {
    if (a === undefined || b === undefined) {
        return "Error: missing arguments!";
    }
    return a + b;
}

function subtract(a = 0, b = 0) {
    return a - b;
}

function multiply(...nums) {
    return nums.reduce((acc, val) => acc * val, 1);
}

function divide() {
    if (arguments.length < 2) {
        return "Error: need at least 2 numbers to divide!";
    }
    let result = arguments[0];
    for (let i = 1; i < arguments.length; i++) {
        if (arguments[i] === 0) {
            return "Error: division by zero!";
        }
        result /= arguments[i];
    }
    return result;
}

console.log("Add:", add(5, 3));
console.log("Subtract:", subtract(10));
console.log("Multiply:", multiply(2, 3, 4));
console.log("Divide:", divide(100, 2, 5));

// Task 2

function SolveThis(obj) {
    let res = {};
    for (let key of Object.keys(obj)) {
        switch (key) {
            case "sum":
                res[key] = obj[key].reduce((a, b) => a + b, 0);
                break;
            case "max":
                res[key] = Math.max(...obj[key]);
                break;
            case "min":
                res[key] = Math.min(...obj[key]);
                break;
            case "round":
                res[key] = obj[key].map(n => Math.round(n));
                break;
            case "abs":
                res[key] = obj[key].map(n => Math.abs(n));
                break;
            case "ceil":
                res[key] = obj[key].map(n => Math.ceil(n));
                break;
            case "floor":
                res[key] = obj[key].map(n => Math.floor(n));
                break;
            case "random":
                res[key] = Math.random();
                break;
            default:
                res[key] = "Operation not supported!";
        }
    }
    return res;
}

console.log(
    SolveThis({
        sum: [3, 2, 4],
        max: [2, 4, 3, 5],
        min: [5, 3, 4, 3],
        round: [2.4, 3.7],
        abs: [-3, -7, 5],
        ceil: [1.2, 4.1],
        floor: [3.9, 6.8],
        random: []
    })
);
