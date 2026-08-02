//Question 1
var city = prompt("Enter your city");

if (city === "Karachi") {
    alert("Welcome to city of lights");
}

//Question 2
var gender = prompt("Enter your gender");

if (gender === "male") {
    alert("Good Morning Sir.");
} else {
    alert("Good Morning Ma'am.");
}

//Question 3
var color = prompt("Enter traffic signal color");

if (color === "red") {
    alert("Must Stop");
}
else if (color === "yellow") {
    alert("Ready to move");
}
else if (color === "green") {
    alert("Move now");
}
else {
    alert("Invalid color");
}

//Question 4
var fuel = prompt("Enter remaining fuel in litres");

if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

//Question 5
var totalMarks = +prompt("Enter Total Marks");

var marks1 = +prompt("Enter Marks of Subject 1");
var marks2 = +prompt("Enter Marks of Subject 2");
var marks3 = +prompt("Enter Marks of Subject 3");

var obtainedMarks = marks1 + marks2 + marks3;

var percentage = (obtainedMarks / totalMarks) * 100;

var grade;
var remarks;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}
else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("<h1>Marks Sheet</h1>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks);

//Question 6
var secretNumber = 7;

var guessNumber = +prompt("Guess the secret number (1 to 10)");

if (guessNumber === secretNumber) {
    alert("Bingo! Correct answer");
}
else if (guessNumber + 1 === secretNumber) {
    alert("Close enough to the correct answer");
}
else {
    alert("Wrong answer! Try again.");
}

//Question7
var number = +prompt("Enter a number");

if (number % 3 === 0) {
    alert("The number is divisible by 3");
} else {
    alert("The number is not divisible by 3");
}

//Question 8
var number = +prompt("Enter a number");

if (number % 2 === 0) {
    alert("The number is even");
} else {
    alert("The number is odd");
}

//Question 9
var temperature = +prompt("Enter the temperature");

if (temperature > 40) {
    alert("It is too hot outside.");
}
else if (temperature > 30) {
    alert("The Weather today is Normal.");
}
else if (temperature > 20) {
    alert("Today's Weather is cool.");
}
else if (temperature > 10) {
    alert("OMG! Today's weather is so Cool.");
}
else {
    alert("It's very cold outside.");
}

//Question 10
var num1 = +prompt("Enter first number");
var num2 = +prompt("Enter second number");
var operator = prompt("Enter operator (+, -, *, /, %)");

if (operator === "+") {
    alert("Result: " + (num1 + num2));
}
else if (operator === "-") {
    alert("Result: " + (num1 - num2));
}
else if (operator === "*") {
    alert("Result: " + (num1 * num2));
}
else if (operator === "/") {
    alert("Result: " + (num1 / num2));
}
else if (operator === "%") {
    alert("Result: " + (num1 % num2));
}
else {
    alert("Invalid Operator");
}