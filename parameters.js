"use strict";
// Optional Parameters (?)
function introduce(name, age) {
    console.log(name);
    console.log(age);
}
introduce("Devendra");
introduce("Devendra", 22);
// Default Parameters (=)
function greet3(name = "Guest") {
    console.log(`Hello, ${name}`);
}
greet3("Devendra");
greet3();
