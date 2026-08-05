//Question 1
var input = prompt("Enter a single character:");

var ascii = input.charCodeAt(0);

if (ascii >= 48 && ascii <= 57) {
    alert("The input is a Number.");
}
else if (ascii >= 65 && ascii <= 90) {
    alert("The input is an Uppercase Letter.");
}
else if (ascii >= 97 && ascii <= 122) {
    alert("The input is a Lowercase Letter.");
}
else {
    alert("The input is neither a number nor an uppercase/lowercase letter.");
}

//Question 2
var num1 = +prompt("Enter first integer:");
var num2 = +prompt("Enter second integer:");

if (num1 > num2) {
    alert("The larger number is: " + num1);
} else if (num2 > num1) {
    alert("The larger number is: " + num2);
} else {
    alert("Both integers are equal.");
}

//Question 3
var num = +prompt("Enter a number:");

if (num > 0) {
    alert("The number is Positive.");
} else if (num < 0) {
    alert("The number is Negative.");
} else {
    alert("The number is Zero.");
}

//Question 4
var char = prompt("Enter a character:");

if (
    char === "a" || char === "e" || char === "i" || char === "o" || char === "u" ||
    char === "A" || char === "E" || char === "I" || char === "O" || char === "U"
) {
    alert(true);
} else {
    alert(false);
}

//Question 5
var correctPassword = "abc123";

var userPassword = prompt("Enter your password:");

if (userPassword === "") {
    alert("Please enter your password");
} else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
} else {
    alert("Incorrect password");
}

//Question 6
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

alert(greeting);

//Question 7
var time = +prompt("Enter time in 24-hour format (e.g. 1900):");

if (time >= 0 && time < 1200) {
    alert("Good Morning!");
} else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon!");
} else if (time >= 1700 && time < 2100) {
    alert("Good Evening!");
} else if (time >= 2100 && time <= 2359) {
    alert("Good Night!");
} else {
    alert("Invalid time.");
}
