type PersonInfo = [string, number, boolean];

const displayPersonInfo = (person: PersonInfo): void => {
    const [name, age, hasDriverLicense] = person;

    console.log(
        `Name: ${name}, Age: ${age}, Driving Licence: ${hasDriverLicense ? "Yes" : "No"}`
    );
};

const person1: PersonInfo = ["vinod", 29, true];
const person2: PersonInfo = ["babau", 29, false];

displayPersonInfo(person1);
displayPersonInfo(person2);