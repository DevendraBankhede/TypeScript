"use strict";
const fruits = ["apple", "banana", "orange", "mango"];
// a) Adding element to an array using push
const newUpdatedFruits = fruits.push("kiwi");
// console.log(newUpdatedFruits);
// console.log(fruits);
// b) Removing elements from an array using pop:
const lastData = fruits.pop();
// console.log(lastData);
// console.log(fruits);
// Using for loop
// for(let i = 0; i < fruits.length; i++)
// {
//     console.log(fruits[i]);    
// }
// Using for each moothod 
fruits.forEach((curVal) => console.log(curVal));
