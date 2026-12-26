// 1. Variables
const userName = "Alex";
let score = 10;

// 2. Function
function greetUser(name, points) {
  return `Hello, ${name}! Your current score is ${points}.`;
}

// 3. Array & Loop
const items = ["Apple", "Banana", "Cherry"];
items.forEach((item) => {
  console.log(`Item: ${item}`);
});

// 4. Output to the console
console.log(greetUser(userName, score));