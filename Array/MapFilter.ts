const numbers: number[] =  [1,2,3,4,5];

// Dobule each number
const doubleData:number[] = numbers.map((curVal:number) => curVal * 2)
console.log(doubleData);

//? 2:Converting numbers to strings
const numbertoString:string[] = number.map((curElm:number) => curElm.toString() )
console.log(numbertoString);

// filter mathod 

// 1 Filtering even numbers
// const evenNumbers:number[] = number.filter((curElm:number) => curElm % 2 ==0)
// console.log(evenNumbers);

// 2: Filtering numbers greater than 3
const numberGreaterThanThree = numbers.filter((curElem:number) => curElem > 3)
console.log(numberGreaterThanThree);
