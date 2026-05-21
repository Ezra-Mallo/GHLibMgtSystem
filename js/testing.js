"use strict";
 
// Constant – cannot be changed
const LIBRARY_NAME = "Central Library";
// LIBRARY_NAME = "North Branch";  // ERROR! Cannot reassign const
 
// Variable – can be changed
let currentMembers = 25;
currentMembers = 32;  // OK – new members arrived
 
// String with variable interpolation (template literal)
let bookTitle = "The Midnight Library";
let message = `You have borrowed "${bookTitle}"`;
console.log(message);  // You have borrowed "The Midnight Library"
