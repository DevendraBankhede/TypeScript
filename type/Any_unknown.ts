
// Any type
// let myfavNum:any = 5;
// myfavNum = "Devendra"

// unknown type typeScript

let num2: unknown;
num2 = 5;
// num2 = "thapa";
// num2 = true

if(typeof num2 === "number"){
    console.log(num2 + 5);
}
else if(typeof num2 === "boolean"){
    console.log(num2);
}