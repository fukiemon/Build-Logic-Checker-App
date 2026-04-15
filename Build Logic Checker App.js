// === STEPS 1–2: Declare truthyOrFalsy and check with Boolean() ===
let truthyOrFalsy = true;
console.log(Boolean(truthyOrFalsy)); // true

// === STEP 3: Non-empty string is truthy ===
truthyOrFalsy = "freeCodeCamp";
console.log(Boolean(truthyOrFalsy)); // true

// === STEP 4: Empty string is falsy ===
truthyOrFalsy = "";
console.log(Boolean(truthyOrFalsy)); // false

// === STEP 5: Remove variable & console.log above before continuing ===

// === STEPS 6–9: hasDeveloperJob and isTimmyAGamer ===
let hasDeveloperJob = true;

if (hasDeveloperJob) {
  console.log("Timmy is employed as a developer.");
}

let isTimmyAGamer = false;

if (isTimmyAGamer) {
  console.log("Timmy loves to play World of Warcraft.");
}

// === STEPS 10–12: timmyAge with >= operator and else clause ===
let timmyAge = 17;

if (timmyAge >= 16) {
  console.log("Timmy is old enough to drive.");
} else {
  console.log("Timmy is not old enough to drive.");
}

// === STEP 13: Change timmyAge to less than 16 ===
// timmyAge = 14; // Uncomment this to trigger the else clause