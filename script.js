//String
const firstName = "Paulinus";
const lastName = "Offozor";
console.log(firstName + " " + lastName);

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
