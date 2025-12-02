// Part 1:
// 1.
// Given: let pet = "golden retriever";
// Expected Result: "GOLDEN RETRIEVER"
let pet = "golden retriever";
let upperCasePet = pet.toUpperCase();
console.log(upperCasePet);

// 2.
// Given: let question = "Can you solve this problem?";
// Expected Result: 27
let question = "Can you solve this problem?";
let questionLength = question.length;
console.log(questionLength);

// 3.
// Replace a Word in a String
// Expected Result: "This game is exciting"
let activity = "This game is boring";
let newActivity = activity.replace("boring", "exciting");
console.log(newActivity);

// 4.
// Extract a Substring
// Expected Result: "Adventure"
let headline = "Choose Your Adventure!";
let extractedWord = headline.slice(12, 21);
console.log(extractedWord);

// Part 2.
// Add an Item to an Array
let desserts = ["Ice Cream", "Pie", "Pudding"];
desserts.push("Cake");
console.log(desserts);

// 2.
// Check if the cities array includes "Paris".
let cities = ["London", "New York", "Tokyo"];
let hasParis = cities.includes("Paris");
console.log(hasParis);

// 3.
// Combine Two Arrays
let cars = ["Sedan", "Coupe"];
let trucks = ["Pickup", "SUV"];
let vehicles = cars.concat(trucks);
console.log(vehicles);

// 4.
// Find the index of "Pie" in the desserts array
// Expected Result: 1
let allDesserts = ["Ice Cream", "Pie", "Pudding", "Cake"];
let pieIndex = allDesserts.indexOf("Pie");
console.log(pieIndex);

// 5. Reverse a String.
// Reverse the string "Technology" using a combination of string and array methods.
let word = "Technology";
let reversedWord = word.split("").reverse().join("");
console.log(reversedWord);
