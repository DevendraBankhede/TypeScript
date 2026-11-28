// Type Aliaes

type Person = {
    name: string;
    age: number;
    isStudent: boolean;
    class:string;
    address:{city:string; country:string}
}

const person: Person = {
    name: "Devendra_Bankhede",
    age: 22,
    isStudent: true,
    address: {
        city: "Bhopal",
        country: "India"
    }
}

const person1: Person = {
    name: "Dev_Bankhede",
    age: 22,
    isStudent: true,
    address: {
        city: "pune",
        country: "India"
    }
}

console.log(person.address.country);
type Product = {
    name: string;
    price: number;
    quantity: number;
};

const product:Product = {
    name: "laptop",
    price: 1000,
    quantity: 5
};

const calculateTotalPrice = (product:Product) => {
    return `${product.name} total cost ${product.price * product.quantity}`;
};

console.log(calculateTotalPrice(product));
