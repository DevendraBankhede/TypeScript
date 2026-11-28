"use strict";
// Type Aliaes
const person = {
    name: "Devendra_Bankhede",
    age: 22,
    isStudent: true,
    address: {
        city: "Bhopal",
        country: "India"
    }
};
const person1 = {
    name: "Dev_Bankhede",
    age: 22,
    isStudent: true,
    address: {
        city: "pune",
        country: "India"
    }
};
console.log(person.address.country);
const product = {
    name: "laptop",
    price: 1000,
    quantity: 5
};
const calculateTotalPrice = (product) => {
    return `${product.name} total cost ${product.price * product.quantity}`;
};
console.log(calculateTotalPrice(product));
