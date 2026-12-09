// ==========================================
// 1. Personalized Greeting
// ==========================================

// var userName = prompt("Enter your name:");
// var userAge = Number(prompt("Enter your age:"));
// var currentYear = 2026;
// var birthYear = currentYear - userAge;

// console.log("Hello " + userName + "! You are " + userAge + " years old and you were born around " + birthYear);


// ==========================================
// 2. Currency Converter
// ==========================================

// var egp = Number(prompt("Enter amount in EGP:"));
// var usd = (egp / 47.22).toFixed(2);
// var eur = (egp / 54.35).toFixed(2);
// var gbp = (egp / 61.95).toFixed(2);

// console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");



// ==========================================
// 3. Even or Odd Checker
// ==========================================

// var num = Number(prompt("Enter a number:"));

// if (num % 2 === 0) {
//     console.log(num + " is an even number");
// }
// else {
//     console.log(num + " is an odd number");
// }



// ==========================================
// 4. Time of Day Greeting
// ==========================================
/*
var hour = 14; 

if (hour >= 0 && hour <= 11) {
    console.log("Good morning!");
} 
else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!");
} 
    
else if (hour >= 18 && hour <= 23) {
    console.log("Good evening!");
} 
else {
    console.log("Invalid hour");
}
*/


// ==========================================
// 5. Average Score Calculator
// ==========================================
/*
var score1 = Number(prompt("Enter score 1:"));
var score2 = Number(prompt("Enter score 2:"));
var score3 = Number(prompt("Enter score 3:"));

var average = (score1 + score2 + score3) / 3;
var status = "";

if (average >= 50) {
    status = "Pass";
} 
else {
    status = "Fail";
}

console.log("Average: " + average.toFixed(2) + ", Status: " + status);
*/


// ==========================================
// 6. Simple Calculator
// ==========================================
/*
var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));
var operator = prompt("Enter operator (+, -, *, /):");
var result;

switch (operator) {
    case "+":
        result = num1 + num2;
        console.log(num1 + " + " + num2 + " = " + result);
        break;
    case "-":
        result = num1 - num2;
        console.log(num1 + " - " + num2 + " = " + result);
        break;
    case "*":
        result = num1 * num2;
        console.log(num1 + " * " + num2 + " = " + result);
        break;
    case "/":
        if (num2 !== 0) {
            result = num1 / num2;
            console.log(num1 + " / " + num2 + " = " + result);
        } 
        else {
            console.log("Cannot divide by zero");
        }
        break;
    default:
        console.log("Invalid operator");
}
*/


// ==========================================
// 7. Multiplication Table
// ==========================================
/*
var tableNum = Number(prompt("Enter a number for multiplication table:"));
var tableOutput = "";

for (var i = 1; i <= 10; i++) {
    tableOutput += tableNum + " x " + i + " = " + (tableNum * i) + " ";
}

console.log(tableOutput.trim());
*/


// ==========================================
// 8. Even Numbers Printer
// ==========================================
/*
var evenOutput = "";

for (var i = 2; i <= 10; i += 2) {
    evenOutput += i;
}

console.log(evenOutput);
*/


// ==========================================
// 9. Factorial Calculator
// ==========================================
/*
var factorial = 1;

for (var i = 5; i >= 1; i--) {
    factorial = factorial * i;
}

console.log(factorial);
*/


// ==========================================
// 10. Smallest Integer Finder
// ==========================================

// var n = 1;

// while (n * n <= 50) {
//     n++;
// }

// console.log(n);


// ==========================================
// 11. Value Swapper (Without a third variable)
// ==========================================
/*
var swapNum1 = Number(prompt("Enter first number:"));
var swapNum2 = Number(prompt("Enter second number:"));

swapNum1 = swapNum1 + swapNum2;
swapNum2 = swapNum1 - swapNum2;
swapNum1 = swapNum1 - swapNum2;

console.log("After Swapping: num1=" + swapNum1 + ", num2=" + swapNum2);
*/


// ==========================================
// 12. Movie Access Checker
// ==========================================
/*
var age = Number(prompt("Enter your age:"));
var ticketInput = prompt("Do you have a ticket? (yes/no):");
var hasTicket = (ticketInput === "yes");
var canEnter = false;

if (age >= 18 || hasTicket) {
    canEnter = true;
}

console.log("Access granted: " + canEnter);
*/


// ==========================================
// 13. Largest Number Finder (Nested if)
// ==========================================
/*
var a = Number(prompt("Enter first number:"));
var b = Number(prompt("Enter second number:"));
var c = Number(prompt("Enter third number:"));
var largest;

if (a >= b) {
    if (a >= c) {
        largest = a;
    } 
    else {
        largest = c;
    }
} 
else {
    if (b >= c) {
        largest = b;
    } 
    else {
        largest = c;
    }
}

console.log("Largest number is: " + largest);
*/


// ==========================================
// 14. Salary Calculator
// ==========================================
/*
var hours = Number(prompt("Enter hours worked:"));
var rate = Number(prompt("Enter hourly rate:"));
var regularPay = 0;
var overtimePay = 0;

if (hours > 40) {
    regularPay = 40 * rate;
    overtimePay = (hours - 40) * rate * 1.5;
} 
else {
    regularPay = hours * rate;
    overtimePay = 0;
}

var totalPay = regularPay + overtimePay;

console.log("Regular: $" + regularPay + ", Overtime: $" + overtimePay + ", Total: $" + totalPay);
*/


// ==========================================
// 15. BMI Calculator
// ==========================================

// var weight = Number(prompt("Enter weight in kg:"));
// var height = Number(prompt("Enter height in meters:"));
// var bmi = weight / (height * height);
// var category = "";

// if (bmi < 18.5) {
//     category = "Underweight";
// } 
// else if (bmi < 25) {
//     category = "Normal weight";
// } 
// else if (bmi < 30) {
//     category = "Overweight";
// } 
// else {
//     category = "Obese";
// }

// console.log("BMI: " + bmi.toFixed(2) + " - " + category);


// ==========================================
// 16. Shopping Cart Total
// ==========================================
/*
var amount = Number(prompt("Enter purchase amount:"));
var tax = amount * 0.10;
var discount = 0;

if (amount > 100) {
    discount = amount * 0.05;
}

var finalPrice = amount + tax - discount;

console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);
*/


// ==========================================
// 17. ATM Simulator
// ==========================================
/*
var currentBalance = 500;
var operation = Number(prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):"));

switch (operation) {
    case 1:
        console.log("Your balance is: $" + currentBalance);
        break;
    case 2:
        var withdrawAmount = Number(prompt("Enter amount to withdraw:"));
        if (withdrawAmount <= currentBalance) {
            currentBalance = currentBalance - withdrawAmount;
            console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
        } else {
            console.log("Insufficient balance");
        }
        break;
    case 3:
        var depositAmount = Number(prompt("Enter amount to deposit:"));
        currentBalance = currentBalance + depositAmount;
        console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
        break;
    default:
        console.log("Invalid operation");
}
*/


// ==========================================
// 18. FizzBuzz
// ==========================================
/*
var fizzBuzzLine = "";

for (var i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        fizzBuzzLine += "FizzBuzz ";
    } else if (i % 3 === 0) {
        fizzBuzzLine += "Fizz ";
    } else if (i % 5 === 0) {
        fizzBuzzLine += "Buzz ";
    } else {
        fizzBuzzLine += i + " ";
    }
}

console.log(fizzBuzzLine.trim());
*/


// ==========================================
// 19. Star Pattern Printer (Left Triangular)
// ==========================================
/*
var rows = Number(prompt("Enter number of rows:"));

for (var row = 1; row <= rows; row++) {
    var stars = "";
    for (var col = 1; col <= row; col++) {
        stars += "*";
    }
    console.log(stars);
}
*/


// ==========================================
// 20. Sum of Digits
// ==========================================

var numStr = prompt("Enter a number:");
var sum = 0;

for (var i = 0; i < numStr.length; i++) {
    sum = sum + Number(numStr[i]);
}

console.log("Sum of digits: " + sum);
