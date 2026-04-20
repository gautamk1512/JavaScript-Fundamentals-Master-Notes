// ==========================================
// JavaScript Practice Questions & Solutions
// Developed By: Gautam Singh
// ==========================================

// 1. Program to add two numbers
function addNumbers(a, b) {
    return a + b;
}
console.log("1. Add(5, 10):", addNumbers(5, 10));


// 2. Program to subtract two numbers (find loss)
function findLoss(costPrice, sellingPrice) {
    let loss = costPrice - sellingPrice;
    // Loss only occurs if Cost Price > Selling Price
    return loss > 0 ? loss : 0; 
}
console.log("2. Loss (Cost: 100, Sold: 80):", findLoss(100, 80));


// 3. Program to multiply two numbers
function multiplyNumbers(a, b) {
    return a * b;
}
console.log("3. Multiply(4, 5):", multiplyNumbers(4, 5));


// 4. Program to divide two numbers
function divideNumbers(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero!";
    }
    return a / b;
}
console.log("4. Divide(20, 4):", divideNumbers(20, 4));


// 5. Program to calculate profit or loss
function calculateProfitOrLoss(costPrice, sellingPrice) {
    if (sellingPrice > costPrice) {
        let profit = sellingPrice - costPrice;
        return "Profit of: " + profit;
    } else if (costPrice > sellingPrice) {
        let loss = costPrice - sellingPrice;
        return "Loss of: " + loss;
    } else {
        return "No Profit No Loss";
    }
}
console.log("5. Calculation (CP: 150, SP: 200):", calculateProfitOrLoss(150, 200));


// 6. Program to check whether a number is positive, negative, or zero
function checkNumberType(num) {
    if (num > 0) {
        return "Positive";
    } else if (num < 0) {
        return "Negative";
    } else {
        return "Zero";
    }
}
console.log("6. Type of -5:", checkNumberType(-5));


// 7. Program to check whether a number is even or odd
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}
console.log("7. Is 7 Even or Odd?", checkEvenOdd(7));


// 8. Program to find the greater number between two numbers
function findGreater(a, b) {
    if (a > b) {
        return a + " is greater than " + b;
    } else if (b > a) {
        return b + " is greater than " + a;
    } else {
        return "Both " + a + " and " + b + " are equal";
    }
}
console.log("8. Greater between 15 and 20:", findGreater(15, 20));


// 9. Program to find the largest number among three numbers
function findLargestOfThree(a, b, c) {
    let largest = a;
    
    if (b > largest) {
        largest = b;
    }
    if (c > largest) {
        largest = c;
    }
    
    return largest;
}
console.log("9. Largest of (10, 25, 5):", findLargestOfThree(10, 25, 5));


// 10. Program to check whether a number is divisible by 5 or not
function isDivisibleBy5(num) {
    if (num % 5 === 0) {
        return num + " is Divisible by 5";
    } else {
        return num + " is NOT Divisible by 5";
    }
}
console.log("10. Is 25 Divisible by 5?", isDivisibleBy5(25));
