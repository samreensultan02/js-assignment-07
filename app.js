// Assignment # 35 - 38
// FUNCTIONS in JavaScript


// 1.
function showDateTime() {
    var now = new Date();
    console.log("Current Date & Time: " + now);
}
showDateTime();


// 2. 
function greetUser(firstName, lastName) {
    console.log("Hello " + firstName + " " + lastName);
}
greetUser("Samreen", "Sultan");


// 3.
function addNumbers(a, b) {
    return a + b;
}
console.log("Sum: " + addNumbers(5, 7));


// 4. 
function calculator(num1, num2, operator) {
    if (operator === "+") return num1 + num2;
    else if (operator === "-") return num1 - num2;
    else if (operator === "*") return num1 * num2;
    else if (operator === "/") return num1 / num2;
    else return "Invalid Operator";
}
console.log("Calculator Result: " + calculator(10, 5, "+"));


// 5. 
function square(num) {
    return num * num;
}
console.log("Square: " + square(6));


// 6. 
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}
console.log("Factorial: " + factorial(5));


// 7.
function displayCounting(start, end) {
    for (var i = start; i <= end; i++) {
        console.log(i);
    }
}
displayCounting(1, 10);


// 8. 
function calculateHypotenuse(base, perpendicular) {
    function calculateSquare(x) {
        return x * x;
    }
    var hypotenuse = Math.sqrt(calculateSquare(base) + calculateSquare(perpendicular));
    return hypotenuse;
}
console.log("Hypotenuse: " + calculateHypotenuse(3, 4));


// 9. 
function areaRectangle(width, height) {
    return width * height;
}
// i.
console.log("Area (values): " + areaRectangle(5, 10));
// ii. 
var w = 7, h = 4;
console.log("Area (variables): " + areaRectangle(w, h));


// 10.
function isPalindrome(str) {
    var reversed = str.split("").reverse().join("");
    return str === reversed;
}
console.log("Palindrome (madam): " + isPalindrome("madam"));
console.log("Palindrome (hello): " + isPalindrome("hello"));


// 11. 
function capitalizeWords(str) {
    return str.replace(/\b\w/g, function(char) {
        return char.toUpperCase();
    });
}
console.log(capitalizeWords("the quick brown fox"));


// 12. 
function findLongestWord(str) {
    var words = str.split(" ");
    var longest = "";
    for (var i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }
    return longest;
}
console.log("Longest Word: " + findLongestWord("Web Development Tutorial"));


// 13. 
function countLetter(str, letter) {
    var count = 0;
    for (var i = 0; i < str.length; i++) {
        if (str[i].toLowerCase() === letter.toLowerCase()) {
            count++;
        }
    }
    return count;
}
console.log("Occurrences of 'o': " + countLetter("JSResourceS.com", "o"));


// 14.
function calcCircumference(radius) {
    var circumference = 2 * Math.PI * radius;
    console.log("The circumference is " + circumference.toFixed(2));
}
function calcArea(radius) {
    var area = Math.PI * radius * radius;
    console.log("The area is " + area.toFixed(2));
}
calcCircumference(5);
calcArea(5);


// Assignment # 38 - 44
// FUNCTIONS, SWITCH, LOOPS


// 1. 
function power(a, b) {
    return Math.pow(a, b);
}
console.log("Power: " + power(2, 5));


// 2. 
function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        return true;
    }
    return false;
}
console.log("Leap Year 2024? " + isLeapYear(2024));


// 3. 
function calculateS(a, b, c) {
    return (a + b + c) / 2;
}
function calculateArea(a, b, c) {
    var s = calculateS(a, b, c);
    return Math.sqrt(s * (s - a) * (s - b) * (s - c));
}
console.log("Area of Triangle: " + calculateArea(3, 4, 5));


// 4. 
function average(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}
function percentage(m1, m2, m3) {
    var total = 300;
    return ((m1 + m2 + m3) / total) * 100;
}
function mainFunction(m1, m2, m3) {
    console.log("Average: " + average(m1, m2, m3));
    console.log("Percentage: " + percentage(m1, m2, m3) + "%");
}
mainFunction(85, 90, 95);


// 5.
function customIndexOf(str, char) {
    for (var i = 0; i < str.length; i++) {
        if (str[i] === char) return i;
    }
    return -1;
}
console.log("Index of 'R': " + customIndexOf("JSResourceS.com", "R"));


// 6. 
function removeVowels(sentence) {
    return sentence.replace(/[aeiouAEIOU]/g, "");
}
console.log(removeVowels("Hello World from JavaScript"));


// 7. 
function countSuccessiveVowels(text) {
    var count = 0;
    text = text.toLowerCase();
    for (var i = 0; i < text.length - 1; i++) {
        var pair = text[i] + text[i + 1];
        switch (pair) {
            case "aa":
            case "ae":
            case "ai":
            case "ao":
            case "au":
            case "ea":
            case "ee":
            case "ei":
            case "eo":
            case "eu":
            case "ia":
            case "ie":
            case "ii":
            case "io":
            case "iu":
            case "oa":
            case "oe":
            case "oi":
            case "oo":
            case "ou":
            case "ua":
            case "ue":
            case "ui":
            case "uo":
            case "uu":
                count++;
                break;
        }
    }
    return count;
}
console.log("Successive vowels: " + countSuccessiveVowels("Pleases read this application and give me gratuity"));


// 8.
function toMeters(km) {
    return km * 1000;
}
function toFeet(km) {
    return km * 3280.84;
}
function toInches(km) {
    return km * 39370.1;
}
function toCentimeters(km) {
    return km * 100000;
}
var distance = 10; // km
console.log("Meters: " + toMeters(distance));
console.log("Feet: " + toFeet(distance));
console.log("Inches: " + toInches(distance));
console.log("Centimeters: " + toCentimeters(distance));


// 9. 
function overtimePay(hoursWorked) {
    if (hoursWorked > 40) {
        var overtimeHours = hoursWorked - 40;
        return overtimeHours * 12;
    }
    return 0;
}
console.log("Overtime Pay: Rs. " + overtimePay(50));


// 10.
function currencyNotes(amount) {
    var hundreds = Math.floor(amount / 100);
    var fifty = Math.floor((amount % 100) / 50);
    var tens = Math.floor(((amount % 100) % 50) / 10);
    console.log("You will have " + hundreds + " hundred notes " + fifty + " fifty notes " + tens + " ten notes");
}
currencyNotes(870);  // Example: 870


// Assignment # 43 - 48
// Events | JAVASCRIPT 


// Q1: 
function showAlert() {
  alert("You clicked the link!");
}

// Q2: 
function mobileAlert(num) {
  alert("You clicked Mobile " + num + "!");
}

// Q3: 
function deleteRow(btn) {
  var row = btn.parentNode.parentNode;
  row.parentNode.removeChild(row);
}

// Q4: 
function changeImage() {
  document.getElementById("hoverImg").src = "https://i.pinimg.com/originals/9c/b0/70/9cb070d62dc738a0c3a1a408d68e4af5.jpg";
}
function resetImage() {
  document.getElementById("hoverImg").src ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwZZJmlZJdlRrWRyMzmwiNJtrass_vP3Axaw&s";
}

// Q5: 
let counter = 0;
function increase() {
  counter++;
  document.getElementById("counterValue").innerText = counter;
}
function decrease() {
  counter--;
  document.getElementById("counterValue").innerText = counter;
}
