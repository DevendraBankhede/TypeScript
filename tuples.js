"use strict";
const displayPersonInfo = (person) => {
    const [name, age, hasDriverLicense] = person;
    console.log(`Name: ${name}, Age: ${age}, Driving Licence: ${hasDriverLicense ? "Yes" : "No"}`);
};
const person1 = ["vinod", 29, true];
const person2 = ["babau", 29, false];
displayPersonInfo(person1);
displayPersonInfo(person2);
