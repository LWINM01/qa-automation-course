// 1. String

let name = "Myint Aung Lwin";
let myName = "Toir"; // single quotes but getting converted to double quotes on save.
let studentName = "Alex";

console.log(name);
console.log(myName);
console.log(studentName);

// 2. Number

const birthYear = 1988;
const carModel = 2024;
const studentScore = 90.5;

console.log(birthYear);
console.log(carModel);
console.log(studentScore);

// 3. Boolean
// The light is off when you enter the room
let isLightOn = false;

console.log("Is the light on?", isLightOn);

// Later, someone comes and turn on the light

isLightOn = true;
console.log("what now?", isLightOn);

// 4. Null

let seatOwner = null;

console.log("Seat status:", seatOwner);

// 5. Undefined

let studentPresent;

console.log("Student present?", studentPresent);

studentPresent = "Yes";
console.log("Student present?", studentPresent);

// one more task

studentPresent = null;

console.log(studentPresent);

// 6. Arrays (Non-primitive)   Square brackets

const colors = ["red", "green", "blue"];
const studentScores = [70, 85, 88, 95];

// Array that has all kind of data types
const array = ["Johnathan", 30, true];
console.log(array);

/// 7. Objects (Non-primitive)

let person = {
  name: "Alex",
  age: 42,
  isMarried: false,
  favoriteFruits: ["banana", "apple", "mango"],
};

personTwo = { name: "Cristiano", age: 42, isSocccerPlayer: true };

console.log(person);
console.log(personTwo);
