console.log("Loop Concepts")

var i = 0;
var num = 153;
var sum = 0;
var num1 = num;

console.log("While Loop implementation");
while (num > 0) {
    var digit = num % 10;
    sum += digit ;
    num = Math.floor(num / 10);
}
console.log("1. The sum of digits of " + num1 + " is: " + sum);

var num2 = 153;
if (num2 <= 0) {
    console.log("Please enter a positive integer.");
}
if (num2 === 1) {
    console.log("1 is not a prime number.");
} else {    
for(var i =2; i <= num2; i++) {
    if (num2 % i === 0) {
        console.log("2. " + num2 + " is not a prime number.");
        break;
    }
}
}

var num3 = 12;
console.log("3. To print the tables of a number " + num3 + ":");
for (var i = 1; i <= 10; i++) {
    console.log(num3 + " * " + i + " = " + (num3 * i));
}

var num4 = 150;
console.log("4. To print the factors of a number " + num4 +":");
for (var i = 1; i <= num4; i++) {
    if (num4 % i === 0) {
        console.log(i);
    }
}

var num5 = 154;
var sum1 = 0;
var num6 = num5;
console.log("5. To check if a number " + num5 + " is an Armstrong number");

while (num6 > 0) {
    var digit = num6 % 10;
    sum1 += Math.pow(digit, 3);
    num6 = Math.floor(num6 / 10);
}
if (sum1 === num5) {
    console.log(num5 + " is an Armstrong number.");
} else {
    console.log(num5 + " is not an Armstrong number.");
}