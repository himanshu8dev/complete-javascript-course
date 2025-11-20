'use strict';

/*
let hasDriversLicense = false;
const passTest = true;

if (passTest) hasDriversLicense = true;
if (hasDriversLicense) console.log('I can drive :D');

// const interface = 'acd';
// const private = 121;
// console.log(private);

function logger() {
    console.log('My name is Himanshu');
}

// calling / running / invoking : executing or using the function
// logger();
// logger();
// logger();

function fruitProcessor(apples, oranges) {
    // console.log(apples, oranges);
    const juice = `Juice with ${apples} apples and ${oranges} oranges.`;
    return juice;
}

const appleJuice = fruitProcessor(5, 0);
console.log(appleJuice);

const appleOrangeJuice = fruitProcessor(5, 4);
console.log(appleOrangeJuice);

function describeCountry(country, population, capitalCity) {
    return `${country} has ${population} million people and its capital city is ${capitalCity}.`;
}

const finlandDescription = describeCountry('Finland', 6, 'Helsinki');
console.log(finlandDescription);

const indiaDescription = describeCountry('India', 1400, 'Delhi');
console.log(indiaDescription);

const portugalDescription = describeCountry('Portugal', 10, 'Lisbon');
console.log(portugalDescription);

const germanyDescription = describeCountry('Germany', 83, 'Germany');
console.log(germanyDescription);

// Function declaration
const age1 = calcAge1(1991);
function calcAge1(birthYear) {
    return 2037 - birthYear;
}

// Function expression
const calcAge2 = function (birthYear) {
    return 2037 - birthYear;
}
const age2 = calcAge2(1991);


// Arrow Function
const calcAge3 = birthYear => 2037 - birthYear;
const age3 = calcAge3(1991);
console.log(age3);

const yearsUntilRetirement = (birthYear, firstName) => {
    const age = calcAge3(birthYear);
    const retirement = 60 - age;

    return `${firstName} retires in ${retirement} years`;
}

console.log(yearsUntilRetirement(1995, 'Himanshu'));
console.log(yearsUntilRetirement(1980, 'Bob'));

// Fn to Fn

const cutFruitPieces = fruit => fruit * 4;

function fruitProcessor(apples, oranges) {
    const applePieces = cutFruitPieces(apples);
    const orangePieces = cutFruitPieces(oranges);

    const juice = `Juice with ${applePieces} pieces of apples and ${orangePieces} pieces of oranges.`;
    return juice;
}

console.log(fruitProcessor(2, 4));
console.log(fruitProcessor(8, 1));

// CODING CHALLENGE - 1
const calcAverage = (a, b, c) => (a + b + c) / 3; // generic fn it can calc any average not only for the score so parmas changed.

// Test 1
let scoreDolphins = calcAverage(44, 23, 71);
let scoreKoalas = calcAverage(65, 54, 49);

const checkWinner = function (avgDolphins, avgKoalas) {
    if (avgDolphins >= 2 * avgKoalas) {
        console.log(`Dolphins wins 🏆 (${avgDolphins} vs. ${avgKoalas})`);
    } else if (avgKoalas >= 2 * avgDolphins) {
        console.log(`Koalas wins 🏆 (${avgKoalas} vs. ${avgDolphins})`);
    } else {
        console.log(`No team wins...`);
    }
}

console.log(scoreDolphins, scoreKoalas);
checkWinner(scoreDolphins, scoreKoalas);

// Test 2
scoreDolphins = calcAverage(85, 54, 41);
scoreKoalas = calcAverage(23, 34, 27);
console.log(scoreDolphins, scoreKoalas);
checkWinner(scoreDolphins, scoreKoalas);

// Assignment Function Declarations vs. Expressions

// Fn Declaration
function percentageOfWorld1(population) {
    return (population / 7900) * 100;
}

// Fn Expression
const percentageOfWorld2 = function (population) {
    return (population / 7900) * 100;
}

const prntPopulationMsg = (country, population) => `${country} has ${population} million people, so it's about ${percentageOfWorld1(population)}% of the world population`;

const prntPopulationMsg2 = (country, population) => `${country} has ${population} million people, so it's about ${percentageOfWorld2(population)}% of the world population`;

// let country = 'China';
// let population = 1441;
console.log(prntPopulationMsg2('China', 1431));
console.log(prntPopulationMsg('India', 1441));
console.log(prntPopulationMsg2('Portugal', 10));
console.log(prntPopulationMsg2('USA', 332));
console.log(prntPopulationMsg('Germany', 85));

// Arrow function
const percentageOfWorld3 = (population) => (population / 7900) * 100;

const describePopulation = (country, population) => `${country} has ${population} million people, so it's about ${percentageOfWorld3(population)}% of the world population`;

console.log(describePopulation('China', 1431));
console.log(describePopulation('India', 1441));
console.log(describePopulation('USA', 332));
console.log(describePopulation('Portugal', 10));

// const calcTip = function (tip) {
//     let tipPercentage = 0.2;
//     if (tip >= 50 && tip <= 300) {
//         tipPercentage = 0.15;
//     }

//     return  tip * tipPercentage;
// }
// console.log(calcTip(100));

// const bills = [125, 555, 44];

// const tip1 = calcTip(bills[0]);
// const tip2 = calcTip(bills[1]);
// const tip3 = calcTip(bills[bills.length - 1]);

// const tips = [tip1, tip2, tip3];
// console.log(tips);

// const totals = [bills[0] + tip1, bills[1] + tip2, bills[bills.length - 1] + tip3];
// console.log(totals);


const calcTip = bill => (bill >= 50 && bill <= 300) ? bill * 0.15 : bill * 0.2;
const bills = [125, 555, 44];

const tips = [calcTip(bills[0]), calcTip(bills[1]), calcTip(bills[2])];
const totals = [bills[0] + tips[0], bills[1] + tips[1], bills[2] + tips[2]];

// const tips = [];
// tips.push(calcTip(bills[0]));
// tips.push(calcTip(bills[1]));
// tips.push(calcTip(bills[2]));

// const totals = [];
// totals.push(bills[0] + calcTip(bills[0]));
// totals.push(bills[1] + calcTip(bills[1]));
// totals.push(bills[2] + calcTip(bills[2]));

console.log(bills, tips, totals);

// CHALLENGE #3

const mark = {
    fullName: 'Mark Miller',
    height: 1.69,
    mass: 78,

    calcBMI: function () {
        this.bmi = this.mass / (this.height ** 2);
        return this.bmi;
    }
};

const john = {
    fullName: 'John Smith',
    height: 1.95,
    mass: 92,

    calcBMI: function () {
        this.bmi = this.mass / (this.height ** 2);
        return this.bmi;
    }
};

const johnBMI = john.calcBMI();
const markBMI = mark.calcBMI();
console.log(johnBMI, markBMI);

if (johnBMI > markBMI) {
    console.log(`${john.fullName}'s BMI (${johnBMI}) is higher than ${mark.fullName}'s (${markBMI})!`);
} else if (johnBMI < markBMI) {
    console.log(`${mark.fullName}'s BMI (${markBMI}) is higher than ${john.fullName}'s (${johnBMI})!`);
}

// CHALLENGE #4
const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];

const calcTip = bill => (bill >= 50 && bill <= 300) ? bill * 0.15 : bill * 0.2;

const tips = [];
const totals = [];

for (let i = 0; i < bills.length; i++) {
    const bill = bills[i];
    const tip = calcTip(bill);
    const total = bill + tip;

    tips.push(tip);
    totals.push(total);
}

console.log(bills, tips, totals);

const calcAverage = function (arr) {
    let sum = 0;
    let totalValue = arr.length;

    for (let i = 0; i < totalValue; i++) {
        sum += arr[i];
    }

    return sum / totalValue;
}

console.log(calcAverage(bills));
console.log(calcAverage(tips));
console.log(calcAverage(totals));

// Introduction to Arrays
const populations = [141, 13, 10, 4];

console.log(populations.length === 4);

// Fn Declaration
const percentageOfWorld1 = function (population) {
    return (population / 7900) * 100;
}

const percentages = [
    percentageOfWorld1(populations[0]),
    percentageOfWorld1(populations[1]),
    percentageOfWorld1(populations[2]),
    percentageOfWorld1(populations[3])
];

console.log(percentages);

// Basic Array Operations (Methods)
const neighbours = [];

neighbours['India'] = { 'neighbours': ['Sri Lanka', 'Bhutan', 'Nepal'] };
// neighbours['Utopia'] = {};

// utopia created
// const Utopia = [];
// Utopia['Utopia'] = {};
neighbours.push('Utopia');
// neighbours.shift('Utopia');

// newly country removed
neighbours.pop('Utopia');

if (!neighbours.includes('Germany')) {
    console.log(`Probably not a central european country :D`);
}

console.log(neighbours);

// console.log(neighbours['India'].neighbours[0]);
// neighbours['India'].neighbours[0] = 'China';
neighbours['India'].neighbours[neighbours['India'].neighbours.indexOf('Sri Lanka')] = 'China';

console.log(neighbours['India'].neighbours.indexOf('Sri Lanka'));
// console.log(neighbours);.....
const neighbours = ['Sri Lanka', 'Bhutan', 'Nepal', 'Sweden'];

neighbours.push('Utopia');

neighbours.pop();

if (!neighbours.includes('Germany')) {
    console.log(`Probably not a central european country :D`);
}

// neighbours[neighbours.indexOf('Bhutan')] = 'Myanmar';
neighbours[neighbours.indexOf('Sweden')] = 'Republic of Sweden';

console.log(neighbours);

// Introduction to Objects
const myCountry = {
    country: 'India',
    capital: 'Delhi',
    language: 'Hindi',
    population: 1439,
    neighbours: ['Sri Lanka', 'Bhutan', 'Nepal'],


    // Object Methods
    describe: function () {
        return `${this.country} has ${this.population} million ${this.language}sh-speaking people, ${this.neighbours.length} neighbouring countries and a capital called ${this.capital}`;
    },

    checkIsland: function () {
        this.isIsland = !this.neighbours.length;
    }

    // isIsland will be true if there are no neighbouring countries
    // checkIsland: function () {
    //     return !this.neighbours.length,
    // }
}

// console.log(myCountry);

// Introduction to Objects
// console.log(`${myCountry.country} has ${myCountry.population} million ${myCountry.language}sh-speaking people, ${myCountry.neighbours.length} neighbouring countries and a capital called ${myCountry.capital}`);

myCountry.population += 2;
// console.log(myCountry);

myCountry['population'] -= 2;
// console.log(myCountry.population);

// Object Methods
console.log(myCountry.describe());
myCountry.checkIsland();

console.log(myCountry);

// Iteration: The for Loop

// my solution 
// const voters = 50;
// for (let i = 1; i <= voters; i++) {
//     console.log(`Voter number ${i} is currently voting`);
// }

// actual solution
for (let voter = 1; voter <= 50; voter++)
    console.log(`Voter number ${voter} is currently voting`);

// Looping Arrays, Breaking and Continuing
const populations = [10, 1441, 332, 83];

const percentageOfWorld1 = function (population) {
    return (population / 7900) * 100;
}

const percentages2 = [];
for (let i = 0; i < populations.length; i++) {
    percentages2.push(percentageOfWorld1(populations[i]));
}

// Looping Backwards and Loops in Loops
const listOfNeighbours = ['Germany', ['Canada', 'Mexico'], ['Spain'], ['Norway', 'Sweden', 'Russia']];

// console.log(listOfNeighbours[0][1]);

for (let i = 0; i < listOfNeighbours.length; i++) {
    if (Array.isArray(listOfNeighbours[i])) {
        for (let j = 0; j < listOfNeighbours[i].length; j++) {
            console.log(`Neighbour: ${listOfNeighbours[i][j]}`);
        }
    } else {
        console.log(`Neighbour: ${listOfNeighbours[i]}`);
    }

}

//console.log(`Neighbour: Canada`);
*/

// The while Loop
const populations = [10, 1441, 332, 83];
const percentages3 = [];
const percentageOfWorld1 = function (population) {
    return (population / 7900) * 100;
}

let i = 0;
while (i < populations.length) {
    const perc = percentageOfWorld1(populations[i]);
    percentages3.push(perc);
    i++;
}
console.log(percentages3);

