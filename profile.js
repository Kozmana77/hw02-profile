// profile.js - my profile card
const firstName = "Lizi";
const city = "Tbilisi";
let age = 19;
let sessionsDone = 1;
let isStudent = true;

sessionsDone = sessionsDone + 1; 
console.log(`Hi, I am ${firstName}.`);
console.log(`I live in ${city} and I am ${age} years old.`);
console.log(`Sessions done: ${sessionsDone}`);
console.log(`Am I a student? ${isStudent}`);

console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);