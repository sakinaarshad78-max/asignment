//Question 1
var studentNames = [];

//Question 2
var studentNames = new Array();

//Question 3
var strings = ["Apple", "Banana", "Mango", "Orange"];

//Question 4
var numbers = [10, 20, 30, 40, 50];

//Question 5
var booleanArray = [true, false, true, false];

//Question 6
var mixedArray = ["Sakina", 20, true, 50];

//Question 7
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil", "PhD"];

document.write("<h2>Qualifications:</h2>");

document.write("1) " + qualifications[0] + "<br>");
document.write("2) " + qualifications[1] + "<br>");
document.write("3) " + qualifications[2] + "<br>");
document.write("4) " + qualifications[3] + "<br>");
document.write("5) " + qualifications[4] + "<br>");
document.write("6) " + qualifications[5] + "<br>");
document.write("7) " + qualifications[6] + "<br>");
document.write("8) " + qualifications[7] + "<br>");

//Question 8
var studentNames = ["Michael", "John", "Tony"];
var scores = [320, 230, 480];
var totalMarks = 500;

document.write("Score of " + studentNames[0] + " is " + scores[0] + ". Percentage: " + (scores[0] / totalMarks * 100) + "%<br>");
document.write("Score of " + studentNames[1] + " is " + scores[1] + ". Percentage: " + (scores[1] / totalMarks * 100) + "%<br>");
document.write("Score of " + studentNames[2] + " is " + scores[2] + ". Percentage: " + (scores[2] / totalMarks * 100) + "%<br>");

//Question 9
var colors = ["Red", "Green", "Blue"];

document.write("Original Array: " + colors + "<br><br>");

var color1 = prompt("Enter a color to add at the beginning:");
colors.unshift(color1);

document.write("After adding color at beginning: " + colors + "<br><br>");

var color2 = prompt("Enter a color to add at the end:");
colors.push(color2);

document.write("After adding color at end: " + colors + "<br><br>");

colors.unshift("Yellow", "Pink");

document.write("After adding two colors at beginning: " + colors + "<br><br>");

colors.shift();

document.write("After deleting first color: " + colors + "<br><br>");

colors.pop();

document.write("After deleting last color: " + colors + "<br><br>");

var index = prompt("Enter index where you want to add a color:");
var color3 = prompt("Enter color name:");

colors.splice(index, 0, color3);

document.write("After adding color at desired index: " + colors + "<br><br>");

var deleteIndex = prompt("Enter index from where you want to delete:");
var deleteCount = prompt("How many colors do you want to delete?");

colors.splice(deleteIndex, deleteCount);

document.write("After deleting colors: " + colors + "<br>");

//Question 10
var scores = [320, 230, 480, 120];

document.write("Scores of Students: " + scores + "<br>");

scores.sort(function(a, b) {
    return a - b;
});

document.write("Ordered Scores of Students: " + scores);

//Question 11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

var selectedCities = cities.slice(0, 3);

document.write("Cities list: " + cities + "<br><br>");
document.write("Selected cities list: " + selectedCities);

//Question 12
var cities = [
    ["Karachi", "Lahore", "Islamabad"],
    ["New York", "Los Angeles", "Chicago"],
    ["London", "Manchester", "Liverpool"]
];

document.write("Cities of different countries:<br><br>");

document.write(cities[0] + "<br>");
document.write(cities[1] + "<br>");
document.write(cities[2] + "<br>");

