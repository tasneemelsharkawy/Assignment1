// Q1
let str = "123";
let result = Number(str) + 7;
console.log("Q1:", result);

// Q2
let value = 0;

if (!value) {
    console.log("Q2: Invalid");
}

// Q3
console.log("Q3:");
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue;
    }
    console.log(i);
}

// Q4
let numbers = [1, 2, 3, 4, 5];

let evenNumbers = numbers.filter(num => num % 2 === 0);

console.log("Q4:", evenNumbers);

// Q5
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let mergedArray = [...arr1, ...arr2];

console.log("Q5:", mergedArray);

// Q6
let day = 2;

switch (day) {
    case 1:
        console.log("Q6: Sunday");
        break;
    case 2:
        console.log("Q6: Monday");
        break;
    case 3:
        console.log("Q6: Tuesday");
        break;
    case 4:
        console.log("Q6: Wednesday");
        break;
    case 5:
        console.log("Q6: Thursday");
        break;
    case 6:
        console.log("Q6: Friday");
        break;
    case 7:
        console.log("Q6: Saturday");
        break;
    default:
        console.log("Q6: Invalid day");
}

// Q7
let words = ["a", "ab", "abc"];

let lengths = words.map(word => word.length);

console.log("Q7:", lengths);

// Q8
function checkDivisible(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        return "Divisible by both";
    }

    return "Not divisible by both";
}

console.log("Q8:", checkDivisible(15));

// Q9
const square = num => num * num;

console.log("Q9:", square(5));

// Q10
function describePerson({ name, age }) {
    return `${name} is ${age} years old`;
}

const person = {
    name: "John",
    age: 25
};

console.log("Q10:", describePerson(person));

// Q11
function sum(...numbersList) {
    return numbersList.reduce((total, number) => total + number, 0);
}

console.log("Q11:", sum(1, 2, 3, 4, 5));

// Q12
function getSuccess() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}

getSuccess().then(result => {
    console.log("Q12:", result);
});

// Q13
function findLargest(arr) {
    return Math.max(...arr);
}

console.log("Q13:", findLargest([1, 3, 7, 2, 4]));

// Q14
function getKeys(obj) {
    return Object.keys(obj);
}

const user = {
    name: "John",
    age: 30
};

console.log("Q14:", getKeys(user));

// Q15
function splitWords(sentence) {
    return sentence.split(" ");
}

console.log("Q15:", splitWords("The quick brown fox"));