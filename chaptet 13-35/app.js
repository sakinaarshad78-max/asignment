//Question 1
var currentDate = new Date();
document.write(currentDate);

//Question 2
var currentMonth = new Date().toLocaleString("default", { month: "long" });
alert(currentMonth);

//Question 3
var today = new Date();
var day = today.toString().slice(0, 3);
alert(day);

//Question 4
var today = new Date();
var day = today.getDay();

if (day === 0 || day === 6) {
    alert("It's Fun day");
}

//Question 5
var today = new Date();
var date = today.getDate();

if (date < 16) {
    alert("First fifteen days of the month");
} else {
    alert("Last days of the month");
}

//Question 6
var today = new Date();
var hour = today.getHours();

if (hour < 12) {
    alert("Its AM");
} else {
    alert("Its PM");
}

//Question 7
var laterDate = new Date("December 31, 2020");

//Question 8
var ramadan = new Date("June 18, 2015");
var today = new Date();

var daysPassed = Math.floor((today - ramadan) / (1000 * 60 * 60 * 24));

alert(daysPassed + " days have passed since 1st Ramadan");

//Question 9
var age = prompt("Enter your age:");
var birthYear = new Date().getFullYear() - age;

document.write("Your birth year is " + birthYear);