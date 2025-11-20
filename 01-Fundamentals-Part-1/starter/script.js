/*
let js = 'amazing';
console.log(40 + 8 + 23 - 10);

console.log("Jonas");
console.log("23");

let firstName = "Jonas";
console.log(firstName);

let javascriptIsFun = true;
console.log(javascriptIsFun);

// console.log(typeof true);
console.log(typeof javascriptIsFun);
// console.log(typeof 23);
// console.log(typeof 'Jonas');

javascriptIsFun = 'YES!';
console.log(typeof javascriptIsFun);

let year;
console.log(year);
console.log(typeof year);

year = 1991;
console.log(typeof year);

console.log(typeof null);

let age = 30;
age = 31;

const birthYear = 1991;
// birthYear = 1990;
// const job;

var job = 'programmer';
job = 'teacher';

lastName = 'Schemtmann';
console.log(lastName);

// Math Operators
const now = 2037;
const ageHimanshu = now - 1995;
const ageKush = now - 2025;
console.log(ageHimanshu, ageKush);

console.log(ageHimanshu * 2, ageHimanshu / 10, 2 ** 3);
// 2 ** 3 means 2 to the power of 3 = 2 * 2 * 2;

const firstName = 'Himanshu';
const lastName = 'Kubavat';
console.log(firstName + ' ' + lastName);

// Assignment Operator
let x = 10 + 5; // 15
x += 10; // x = x + 10 = 25
x *= 4; // x = x * 4 = 100
x /= 1; // x = x / 1 = 100
x++; // x = x + 1 = 101
x--; // x = x - 1 = 100
x--; // 99
console.log(x);

// Comparison Operator
console.log(ageHimanshu > ageKush); // >, <, >=, <=
console.log(ageKush >= 18);

const isFullAge = ageKush >= 18;

console.log(now - 1995 > now - 2025);

const now = 2037;
const ageHimanshu = now - 1995;
const ageKush = now - 2025;

console.log(now - 1995 > now - 2025);

// console.log(25 - 10 - 5);
let x, y;
x = y = 25 - 10 - 5; // x = y = 10; x = 10;
console.log(x, y);

const averageAge = (ageHimanshu + ageKush) / 2;
console.log(ageHimanshu, ageKush, averageAge);

// CHALLENGE 1

const massMark = 95;
const heightMark = 1.88;
const massJohn = 85;
const heightJohn = 1.76;

// const massMark = 78;
// const heightMark = 1.69;
// const massJohn = 95;
// const heightJohn = 1.95;

// const BMI = mass / (height ** 2)

const BMIMark = massMark / (heightMark ** 2);
const BMIJohn = massJohn / (heightJohn ** 2);

const markHigherBMI = BMIMark > BMIJohn;

console.log(BMIMark, BMIJohn, markHigherBMI);

const firstName = 'Himanshu';
const job = 'Programmer';
const birthYear = 1995;
const year = 2037;

const himanshu = "I'm " + firstName + ", a " + (year - birthYear) + " years old, " + job + "!";

console.log(himanshu);

const himanshuNew = `I'm ${firstName}, a ${year - birthYear} years old, ${job}!`;
console.log(himanshuNew);

const age = 15;

if (age >= 18) {
    console.log('Sarah can start driving license 🚗');
} else {
    const yearsLeft = 18 - age;
    console.log(`Sarah is too young. wait another ${yearsLeft} year(s). :)`);
}

// CHALLENGE 2
const massMark = 95;
const heightMark = 1.88;
const massJohn = 85;
const heightJohn = 1.76;

// const massMark = 78;
// const heightMark = 1.69;
// const massJohn = 95;
// const heightJohn = 1.95;

// const BMI = mass / (height ** 2)

const BMIMark = massMark / (heightMark ** 2);
const BMIJohn = massJohn / (heightJohn ** 2);

const markHigherBMI = BMIMark > BMIJohn;

if (BMIMark > BMIJohn) {
    console.log("Mark's BMI is higher than John's!");
    console.log(`Mark's BMI ${BMIMark} is higher than John's ${BMIJohn}!`);
} else {
    console.log("John's BMI is higher than Mark's!");
    console.log(`John's BMI ${BMIMark} is higher than Mark's ${BMIJohn}!`);
}

// CHALLENGE #3
// const dolphinsGameScore = 96 + 108 + 89;
// const koalasGameScore = 88 + 91 + 110;

// const scoreDolphins = dolphinsGameScore / 3;
// const scoreKoalas = koalasGameScore / 3;

// if (scoreDolphins === scoreKoalas) {
//     console.log(`Both win the trophy`);
// } else if (scoreDolphins > scoreKoalas) {
//     console.log(`Dolphins win the trophy`);
// } else {
//     console.log(`Koalas win the trophy`);
// }

// BONUS 2
const dolphinsGameScore = 97 + 112 + 101;
// const koalasGameScore = 109 + 95 + 123;
const koalasGameScore = 109 + 95 + 106;

const scoreDolphins = dolphinsGameScore / 3;
const scoreKoalas = koalasGameScore / 3;

console.log(scoreDolphins, scoreKoalas);

const minRequiredScoreToWin = 100;

const minScoreHitDolphins = minRequiredScoreToWin <= scoreDolphins;
const minScoreHitKoalas = minRequiredScoreToWin <= scoreKoalas;

if (
    (minScoreHitKoalas && minScoreHitDolphins) && scoreDolphins === scoreKoalas
) {
    console.log(`Both win the trophy`);
} else if (minScoreHitDolphins && scoreDolphins > scoreKoalas) {
    console.log(`Dolphins win the trophy`);
} else if (minScoreHitKoalas && scoreDolphins < scoreKoalas) {
    console.log(`Koalas win the trophy`);
}

const day = 'monday';

switch (day) {
    case 'monday':
        console.log('Plan for weekly task needs to be completed');
        console.log('In evening re-calling any of the weekly task needs to be adjusted');
        break;
    case 'tuesday':
        console.log(`start working over the task`);
    case 'wednesday':
        console.log(`start working over the task`);

}
// CHALLENGE #4

// TIP CALCULATOR
const bill = 275;
const minBill = 50;
const maxBill = 300;

const tipPercentage = (bill >= minBill && bill <= maxBill) ? 15 : 20;
const tip = bill * (tipPercentage / 100);

// console.log(bill, bill + tip);
console.log(`The bill was ${bill}, the tip was ${tip}, and the total value ${bill + tip}`);


// Equality Operators: == vs. ===

const numNeighbours = Number(
    prompt('How many neighbour countries does your contry have?')
);

if (numNeighbours === 1) {
    console.log(`Only 1 border!`);
} else if (numNeighbours > 1) {
    console.log(`More than 1 border`);
} else {
    console.log(`No borders`);
}

// Logical Operators

// const isSpeakEnglish = true;
// const isIsland = false;
// const population = 60;

// if (isSpeakEnglish && !isIsland && population < 50) {
//     console.log(`You should live in Portugal :)`);
// } else {
//     console.log(`Portugal does not meet your criteria :(`);
// }

const country = 'portugal';
const language = 'english';
const population = 40;
const isIsland = false;

if (language === 'english' && population < 50 && !isIsland) {
    console.log(`You should live in ${country} :)`);
} else {
    console.log(`${country} does not meet your criteria :(`);
}

// The switch Statement
const language = 'arabic';

switch (language) {
    case 'chinese':
    case 'mandarin':
        console.log('MOST number of native speakers!');
        break;
    case 'spanish':
        console.log('2nd place in number of native speakers');
        break;
    case 'english':
        console.log('3rd place');
        break;
    case 'hindi':
        console.log('Number 4');
        break;
    case 'arabic':
        console.log('5th most spoken language');
        break;
    default:
        console.log('Great language too :D');
}
*/

const country = 'Portugal';
const population = 13;

console.log(
    `${country}'s population is ${population > 33 ? 'above' : 'below'} average`
);