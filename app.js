var city = prompt("Enter city name:");
if (city === "Karachi") {
  alert("Welcome to city of lights");
}
var gender = prompt("Enter your gender:");
if (gender === "male") {
  alert("Good Morning Sir");
} else if (gender === "female") {
  alert("Good Morning Ma'am");
}
var signal = prompt("Enter signal color:");
if (signal === "red") {
  alert("Must Stop");
} else if (signal === "yellow") {
  alert("Ready to move");
} else if (signal === "green") {
  alert("Move now");
}
var fuel = prompt("Enter remaining fuel in litres:");
if (fuel < 0.25) {
  alert("Please refill the fuel in your car");
}
var a = 4;
if (++a == 5){
alert("given condition for variable a is true");
}

 var b = 82;
if (b++ == 83){
alert("given condition for variable b is true");
}
var c = 12;

if (c++ == 13){
alert("condition 1 is true");
}

if (c == 13){
alert("condition 2 is true"); 
}

if (++c < 14){
alert("condition 3 is true");
}

if(c == 14){
alert("condition 4 is true"); 
}
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost == laborCost + materialCost) {
alert("The cost equals"); 
}
if (true) {
alert("True"); 
}
if (false) {
alert("False"); 
}
if("car" < "cat") {
alert("car is smaller than cat"); 
}
var totalMarks = 300;
var marksObtained = prompt("Enter marks obtained:");
var percentage = (marksObtained / totalMarks) * 100;

var grade, remarks;

if (percentage >= 80) {
  grade = "A-one";
  remarks = "Excellent";
} else if (percentage >= 73) {
  grade = "B";
    remarks = "You need to improve";}
 else if (percentage >= 73) {
 grade = "B";
  remarks = "You need to improve";
} else {
  grade = "Fail";
  remarks = "Sorry";
}

document.write("<h2>Marks Sheet</h2>");
document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks);

var secret = 7;
var guess = prompt("Guess number (1 to 10):");

if (guess == secret) {
  alert("Bingo! Correct answer");
} else if (guess == secret - 1 || guess == secret + 1) {
  alert("Close enough to the correct answer");
}
var num = prompt("Enter a number:");
if (num % 3 === 0) {
  alert("Number is divisible by 3");
}
var num = prompt("Enter number:");
if (num % 2 === 0) {
  alert("Even Number");
} else {
  alert("Odd Number");
}
var temp = prompt("Enter temperature:");

if (temp > 40) {
  alert("It is too hot outside.");
} else if (temp > 30) {
  alert("The Weather today is Normal.");
} else if (temp > 20) {
  alert("Today's Weather is cool.");
} else if (temp > 10) {
  alert("OMG! Today's weather is so Cool.");
}
var num1 = +prompt("Enter first number:");
var num2 = +prompt("Enter second number:");
var op = prompt("Enter operator (+, -, *, /, %)");

