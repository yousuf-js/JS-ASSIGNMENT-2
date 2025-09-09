
// Chapter 9 to 11



// Question 01

// var city = prompt("Enter your city name:");
// if (city === "Karachi" || city === "karachi") {
//     document.write("Welcome to city of lights");
// } else {
//     document.write("Welcome to " + city);
// }

// Question 02

// var gender = prompt("Enter your gender (male/female):");
// if (gender === "male" || gender === "Male") {
//     document.write("Good Morning Sir.");
// }
// else if (gender === "female" || gender === "Female") {
//     document.write("Good Morning Ma’am.");
// }
// else {
//     document.write("Good Morning!");
// }

// Question 03

// var color = prompt("Enter traffic signal color (Red/Yellow/Green):");
// color = color.toLowerCase();
// if (color === "red") {
//     document.write("Must Stop");
// }
// else if (color === "yellow") {
//     document.write("Ready to move");
// }
// else if (color === "green") {
//     document.write("Move now");
// }
// else {
//     document.write("Invalid color entered");
// }

// Question 04

// var fuel = prompt("Enter remaining fuel in car (in litres):");
// fuel = parseFloat(fuel);
// if (fuel < 0.25) {
//     document.write("Please refill the fuel in your car");
// } else {
//     document.write("Fuel is enough for now");
// }

// Question 05

// 1st Expression
// var a = 4; 
// if (++a === 5){ 
// alert("given condition for variable a is true"); 
// }

// 2nd Expression
// var b = 82; 
// if (b++ === 83){ 
// alert("given condition for variable b is true"); 
// }

// 3rd Expression
// var c = 12; 
// if (c++ === 13){ 
// alert("condition 1 is true"); 
// } 
// if (c === 13){ 
// alert("condition 2 is true"); 
// } 
// if (++c < 14){ 
// alert("condition 3 is true"); 
// } 
// if(c === 14){ 
// alert("condition 4 is true"); 
// }

// 4th Expression
// var materialCost = 20000; 
// var laborCost = 2000; 
// var totalCost = materialCost + laborCost; 
// if (totalCost === laborCost + materialCost){ 
// alert("The cost equals"); 
// } 

// 5th Expression
// if (true){ 
// alert("True"); 
// } 
// if (false){ 
// alert("False"); 
// }

// 6th Expression
//  if("car" < "cat"){ 
// alert("car is smaller than cat"); 
// }

// Question 06

// var sub1 = +prompt("Enter marks obtained in Subject 1 (out of 100):");
// var sub2 = +prompt("Enter marks obtained in Subject 2 (out of 100):");
// var sub3 = +prompt("Enter marks obtained in Subject 3 (out of 100):");
// var totalMarks = +prompt("Enter total marks:");
// var obtainedMarks = sub1 + sub2 + sub3;
// var percentage = (obtainedMarks / totalMarks) * 100;
// var grade, remarks;
// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Go Study Brother ";
// }
// document.write("<h3>Marks Sheet</h3>");
// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Marks Obtained: " + obtainedMarks + "<br>");
// document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
// document.write("Grade: " + grade + "<br>");
// document.write("Remarks: " + remarks);

// Question 07

// var secretNumber = 7;
// var guess = +prompt("Guess the secret number (1 to 10):");
// if (guess === secretNumber) {
//     alert("Bingo! Correct answer");
// } else if (guess + 1 === secretNumber) {
//     alert("Close enough to the correct answer");
// } else {
//     alert("Wrong guess! Try again");
// }

// Question 08

// var number = +prompt("Enter a number:");
// if (number % 3 === 0) {
//     alert(number + " is divisible by 3");
// } else {
//     alert(number + " is NOT divisible by 3");
// }

// Question 09

// var number = +prompt("Enter a number:");
// if (number % 2 === 0) {
//     alert(number + " is an EVEN number");
// } else {
//     alert(number + " is an ODD number");
// }

// Question 10

// var temp = +prompt("Enter the temperature:");
// if (temp > 40) {
//     alert("It is too hot outside.");
// }
// else if (temp > 30) {
//     alert("The Weather today is Normal.");
// }
// else if (temp > 20) {
//     alert("Today’s Weather is cool.");
// }
// else if (temp > 10) {
//     alert("OMG! Today’s weather is so Cool.");
// }
// else {
//     alert("It's very cold today!");
// }

// Question 11

// var num1 = +prompt("Enter first number:");
// var num2 = +prompt("Enter second number:");
// var operation = prompt("Enter operation (+, -, *, /, %):");
// var result;
// if (operation === "+") {
//     result = num1 + num2;
// }
// else if (operation === "-") {
//     result = num1 - num2;
// }
// else if (operation === "*") {
//     result = num1 * num2;
// }
// else if (operation === "/") {
//     result = num1 / num2;
// }
// else if (operation === "%") {
//     result = num1 % num2;
// }
// else {
//     result = "Invalid operation!";
// }
// alert("Result: " + result);




// Chapter 12 to 13




// Question 01

// var char = prompt("Enter a character (number or letter):");
// var ascii = char.charCodeAt(0);
// if (ascii >= 48 && ascii <= 57) {
//     alert("It is a NUMBER");
// }
// else if (ascii >= 65 && ascii <= 90) {
//     alert("It is an UPPERCASE letter");
// }
// else if (ascii >= 97 && ascii <= 122) {
//     alert("It is a LOWERCASE letter");
// }
// else {
//     alert("It is neither a number nor a letter");
// }

// Question 02

// var num1 = +prompt("Enter first integer:");
// var num2 = +prompt("Enter second integer:");
// if (num1 > num2) {
//     alert(num1 + " is larger than " + num2);
// }
// else if (num2 > num1) {
//     alert(num2 + " is larger than " + num1);
// }
// else {
//     alert("Both numbers are equal");
// }

// Question 03

// var num = +prompt("Enter a number:");
// if (num > 0) {
//     alert(num + " is a POSITIVE number");
// }
// else if (num < 0) {
//     alert(num + " is a NEGATIVE number");
// }
// else {
//     alert("The number is ZERO");
// }

// Question 04

// var char = prompt("Enter a single character:").toLowerCase();
// if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//     alert(true);
// } else {
//     alert(false);
// }

// Question 05

// var correctPassword = "12345";
// var userPassword = prompt("Enter your password:");
// if (!userPassword) {
//     alert("Please enter your password");
// }
// else if (userPassword === correctPassword) {
//     alert("Correct! The password you entered matches the original password");
// }
// else {
//     alert("Incorrect password");
// }

// Question 06

// var greeting;
// var hour = 13;
// if (hour < 18) {
//   greeting = "Good day";
// } else {
//   greeting = "Good evening";
// }
// alert(greeting); // Output: "Good day"

// Question 07
// var time = +prompt("Enter time in 24-hour format (e.g., 1900 = 7 PM):");
// if (time >= 1900 && time < 1200) {
//     alert("Good Morning!");
// }
// else if (time >= 1200 && time < 1700) {
//     alert("Good Afternoon!");
// }
// else if (time >= 1700 && time < 2100) {
//     alert("Good Evening!");
// }
// else if (time >= 2100 && time <= 2359) {
//     alert("Good Night!");
// }
// else {
//     alert("Invalid time entered!");
// }
