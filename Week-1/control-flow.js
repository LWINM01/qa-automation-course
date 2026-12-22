let age = 24;

// if is keyword
/// Inside parenthesis  (), we need to give a condition .
// indide curly braces {}, we have to give the code that we want to execute if the condition is true.

if (age > 18) {
  console.log("Hey, you are at an age that you can go to college!!!");
}

// 2. Example of the conditon is false.

age = 13;

if (age > 18) {
  console.log("Hey, you are at an age that you can go to college!!!");
}

// 3. Else if

let studentScore = 75;

if (studentScore > 90) {
  console.log("Grade A ");
} else if (studentScore > 75) {
  console.log("Grade B");
}

let isRaining = true;

if (isRaining) {
  console.log("Take your umbrella, you are going to get wet");
} else {
  console.log("You don't neean umbrella,it's sunny outside");
}

// Switch statement

let day = 3;

switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  default:
    console.log("Not a good day");
}

// Test
