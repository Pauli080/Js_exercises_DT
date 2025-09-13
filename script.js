//String
const firstName1 = "Paulinus";
const lastName1 = "Offozor";
console.log(firstName1 + " " + lastName1);

//Number
const num1 = 30;
const num2 = 10;

const sum = num1 + num2;
const difference = num1 - num2;
const product = num1 * num2;
const quotient = num1 / num2;
const modulus = num1 % num2;
console.log(sum);
console.log(difference);
console.log(product);
console.log(quotient);
console.log(modulus);

//Type Checking
const fathersName = "Matthew";
const age = 75;
console.log(typeof "Matthew");
console.log(typeof age);

//Boolean Logic
let isSunny = true;
let isWarm = false;

console.log(typeof true);
console.log(typeof false);

//Increment and Decrement
let year = 10;
year++;
console.log(year);

year--;
console.log(year);

year++;
console.log(year);

let agePaul = 25;
let ageJoy = 17;

//Comparison Operators
console.log(agePaul > ageJoy);
console.log(ageJoy < agePaul);
console.log(ageJoy >= 20);
console.log(agePaul <= 18);
console.log(agePaul === ageJoy);
console.log(ageJoy !== agePaul);

//Creation
let houseNumber = 23;
let liveIn = "Irrua";
let car;
let stllLeaning = true;
let PI = 3.1415;

console.log(houseNumber);
console.log(liveIn);
console.log(car);
console.log(stllLeaning);
console.log(PI);

//Array Creation
let aboutMe = [2000, { name: "Paulinus", age: 20 }, true, null, "Hello"];

console.log(aboutMe);
console.log(typeof aboutMe);

//String to Number
let girlFriends = "2";

let girls = parseInt(girlFriends);
console.log(girls, typeof girls);

let xGirlFriends = Number(girlFriends);
console.log(xGirlFriends, typeof xGirlFriends);

//Type Coercion
let myAge = "20";
let firendAge = 21;

let bthAge = myAge + firendAge;
console.log(bthAge);

//Section Two

let fullName = "Paulinus Offozor";
let firstName = fullName.slice(0, 8);
console.log(firstName);

//Boolean Toggle
let isActive = true;
isActive = !isActive;
isActive = !isActive;

console.log(isActive);

//Array Concatenation
let oddNumbers = [1, 3, 5, 7, 9];
let evenNumbers = [2, 4, 6, 8];

let combinedNumbers = oddNumbers.concat(evenNumbers);
console.log(combinedNumbers);

//Strict Vs Loose Equality
let huxNumber = "28";
let rooms = 2;
console.log(oddNumbers === evenNumbers);
console.log(oddNumbers == evenNumbers);

//String Replacement
let myDog = "Is a bad dog";
let dog = myDog.replace("bad", "good");
console.log(dog);

//Nullish Coalescing
let dogsName;
let result = dogsName ?? "unknown";
console.log(result);

//Array Includes
let colors = ["red", "green", "blue"];
let hasBlue = colors.includes("blue");
console.log(hasBlue);
