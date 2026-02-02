// Perfect Number Application

let input = prompt("Please enter a number :");

if(input === null){
    alert("Operation Cancelled");
} else if(input.trim() == "" || isNaN(input) || input <= 0) {
    alert("Please enter only numbers! Also, do not enter 0 or negative values!");
} else {
    let number = Number(input);
    if (!Number.isInteger(number)) {
        alert("Please enter a positive integer!")
    } else {
        checkPerfectNumber(number);
    }
}

function checkPerfectNumber(num){
    if (num === 1) {
        alert("This number is not a perfect number!");
        return;
    }
    let sum = 1;
    for(let i = 2; i<=num/2; i++) {
        if (num % i === 0) {
            sum+=i
        }
    }
    sum += num;
    if (sum === num * 2) /* Or num === sum / 2 */ {
        alert("This number is a perfect number.")
    } else {
        alert("This number is not a perfect number!")
    }
}