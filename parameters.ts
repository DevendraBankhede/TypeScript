// Optional Parameters (?)

function introduce(name: string, age?: number) {
  console.log(name);
  console.log(age);
}

introduce("Devendra");
introduce("Devendra", 22);

// Default Parameters (=)

function greet3(name: string = "Guest") {
  console.log(`Hello, ${name}`);
}

greet3("Devendra");
greet3();
