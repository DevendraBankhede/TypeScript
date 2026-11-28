type Student = {
    name:string;
    age:number;
    gender?:string;
    greet: (country:string) => string
}

const student1:Student = {
    name:"Devendra",
    age:29,
    greet: (country):string => `Welcome My name is ${name}, I am ${age}yrs old & I am from ${country}`
}

let myFavNum: String = "5"

const introduction: (studen1: Student) => string = (studen1:Student):string => {
    const {name, age} = student1;
    return `Welcome My name is ${name}, I am ${age}yrs old`;
}

console.log(...data: introduction(student1));
console.log(...data: student1.greet(country: 'India'));
