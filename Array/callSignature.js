"use strict";
const student1 = {
    name: "Devendra",
    age: 29
};
let myFavNum = "5";
const introduction = (studen1) => {
    const { name, age } = student1;
    return `Welcome My name is ${name}, I am ${age}yrs old`;
};
console.log(...data, introduction(student1));
