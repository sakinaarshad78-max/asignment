//Question 1
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

var fullName = firstName + " " + lastName;

document.write("Hello " + fullName);

//Question 2
var phone = prompt("Enter your favorite mobile phone model:");

document.write("My favorite phone is: " + phone + "<br>");
document.write("Length of string: " + phone.length);

//Question 3
var word = "Pakistani";

var index = word.indexOf("n");

document.write("String: " + word + "<br>");
document.write("Index of 'n': " + index);

//Question 4
var word = "Hello World";

var index = word.lastIndexOf("l");

document.write("String: " + word + "<br>");
document.write("Last index of 'l': " + index);

//Question 5
var word = "Pakistani";

var character = word.charAt(3);

document.write("String: " + word + "<br>");
document.write("Character at index 3: " + character);

//Question 6
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

var fullName = firstName.concat(" ", lastName);

document.write("Hello " + fullName);

//Question 7
var city = "Hyderabad";

var newCity = city.replace("Hyder", "Islam");

document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity);

//Question 8
var message = "Ali and Sami are best friends. They play cricket and football together.";

var newMessage = message.replace(/and/g, "&");

document.write(newMessage);

//Question 9
var input = prompt("Enter something:");

var upperCase = input.toUpperCase();

document.write("User input: " + input + "<br>");
document.write("Upper case: " + upperCase);

//Question 10
var input = prompt("Enter a sentence:");

var titleCase = input
    .toLowerCase()
    .split(" ")
    .map(function(word) {
        return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");

document.write("User input: " + input + "<br>");
document.write("Title case: " + titleCase);

//Question11
var num = 35.36;

var result = num.toString().replace(".", "");

document.write("Number: " + num + "<br>");
document.write("Result: " + result);

//Question 12
var username = prompt("Enter your username:");

for (var i = 0; i < username.length; i++) {
    var code = username.charCodeAt(i);

    if (code == 33 || code == 44 || code == 46 || code == 64) {
        alert("Please enter a valid username.");
        break;
    }
}

//Question 13
var A = ["cake", "apple pie", "cookie", "chips", "patties"];

var search = prompt("Enter an item to search:");

var item = search.toLowerCase();

if (A.indexOf(item) !== -1) {
    alert(search + " is available in the list.");
} else {
    alert(search + " is not available in the list.");
}

//Question 14
var password = prompt("Enter your password:");

var hasAlphabet = false;
var hasNumber = false;

for (var i = 0; i < password.length; i++) {
    var code = password.charCodeAt(i);

    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
        hasAlphabet = true;
    }

    if (code >= 48 && code <= 57) {
        hasNumber = true;
    }
}

var firstCode = password.charCodeAt(0);

if (hasAlphabet && hasNumber && !(firstCode >= 48 && firstCode <= 57) && password.length >= 6) {
    document.write("Valid password");
} else {
    document.write("Please enter a valid password.");
}

//Question 15
var university = "University of Karachi";

var arr = university.split(" ");

document.write(arr);

//Question 16
var userInput = prompt("Enter your input:");

var lastCharacter = userInput.charAt(userInput.length - 1);

document.write("User input: " + userInput + "<br>");
document.write("Last character of input: " + lastCharacter);