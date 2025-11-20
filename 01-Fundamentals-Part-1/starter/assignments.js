/**
 * VALUES & VARIABLES
 */

let country = 'India';
let continent = 'Asia';
let population = 140;

// console.log('Country:', country);
// console.log('Continent:', continent);
// console.log('Population:', population);

/**
 * DATA TYPES
 */
let isIsland = false;
let language;

console.log(typeof isIsland);
console.log(typeof population);
console.log(typeof country);
// console.log(typeof language);

/**
 * let, const and var
 */
language = 'Hindi';
// const country = 'Portugal';
// const continent = 'Europe';
// const isIsland = false;
// isIsland = true;
// console.log(language);

/**
 * Basic Operators
 */
// const countrySplit = population / 2;
// const finalandPopulation = 6;
// const avgCountryPopulation = 33;

// // console.log('People lives in each half by country split in half, and each half would contain half the population', eachHalfSection);
// population++;

// console.log(population);

// const populationIsMoreThanFinlad = population > finalandPopulation;
// // console.log('Country have more people than Finland', populationIsMoreThanFinlad);

// const hasLessPopluationThanAvg = population < avgCountryPopulation;
// // console.log('The average population of a country is 33 million people, country have less people than the average country', hasLessPopluationThanAvg);

// const description = country + ' is in ' + continent + ', and its ' + population + ' million people speak ' + language;
// console.log(description);


console.log(population / 2);

population++;

console.log(population);
console.log(population > 6); // greater the finland
console.log(population < 33); // less than avg population

const description1 =
    country +
    ' is in ' +
    continent +
    ', and its ' +
    population +
    ' million people speak ' +
    language;

// console.log(description1);

/**
 * Strings and Template Literals
 */

const description = `${country} is in ${continent}, and its ${population} million people speak ${language}.`;

console.log(description);

if (population > 33) {
    console.log(`${country} population is above average`);
} else {
    console.log(`${country} population is ${33 - population} million below average`);
}

/**
Type Conversion and Coercion
*/
console.log('9' - '5'); // -> 4 // number
console.log('19' - '13' + '17'); // -> 617 string
console.log('19' - '13' + 17); // -> 23 number
console.log('123' < 57); // -> false boolean
console.log(5 + 6 + '4' + 9 - 4 - 2); // -> 1143 number
