// function Invocation : 
// Greeting function

const greet = (name:string, id:number) =>{
    console.log(`Welcome, ${name} and your id is ${id}`);
}

// Function Call 
greet("Devendra",21);

// function Return Type

const greet1 = (name:string, id:number): string => `Welcome, ${name} and your id is ${id}`;


// Function Call 
const myGreet = greet1("Devendra",1);
console .log(myGreet);


// Ispalindrome 

const isPalindrome = (palin: string): boolean => {
  let myPalin = palin.split("").reverse().join("");

  return myPalin === palin;
};

console.log(isPalindrome("12321"));
console.log(isPalindrome("MADAM"));
console.log(isPalindrome("LEVEL"));
