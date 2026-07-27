// Question 1

var number = 10;

document.write("Result:<br><br>");
document.write("The value of a is: " + number + "<br><br>");
document.write("------------------------------------<br><br>");
document.write("The value of ++a is: " + (++number) + "<br>");
document.write("Now the value of a is: " + number + "<br><br>");
document.write("The value of a++ is: " + (number++) + "<br>");
document.write("Now the value of a is: " + number + "<br><br>");
document.write("The value of --a is: " + (--number) + "<br>");
document.write("Now the value of a is: " + number + "<br><br>");
document.write("The value of a-- is: " + (number--) + "<br>");
document.write("Now the value of a is: " + number);

//Question 2

var a = 2;
var b = 1;
var result = --a - --b + ++b + b--;
document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("result is " + result);

//Question 3

var userName = prompt("Enter your name");
document.write("Hello " + userName + "! Welcome.");

//Question 4

var number = prompt("Enter a number", 5);
document.write("<h2>Multiplication Table of " + number + "</h2>");
document.write(number + " x 1 = " + (number * 1) + "<br>");
document.write(number + " x 2 = " + (number * 2) + "<br>");
document.write(number + " x 3 = " + (number * 3) + "<br>");
document.write(number + " x 4 = " + (number * 4) + "<br>");
document.write(number + " x 5 = " + (number * 5) + "<br>");
document.write(number + " x 6 = " + (number * 6) + "<br>");
document.write(number + " x 7 = " + (number * 7) + "<br>");
document.write(number + " x 8 = " + (number * 8) + "<br>");
document.write(number + " x 9 = " + (number * 9) + "<br>");
document.write(number + " x 10 = " + (number * 10));


