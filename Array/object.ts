type Person = {
    name: string;
    age: number;
    isStudent: boolean;
    address: {
        city: string;
        country: string;
    };
};

const person: Person = {
    name: "Devendra_Bankhede",
    age: 22,
    isStudent: true,
    address: {
        city: "Bhopal",
        country: "India"
    }
};

console.log(person.address.country);