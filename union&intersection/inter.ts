type User = {
    name: string;
    age: number;
};

type MyLocation = {
    city: string;
    country: string;
};

const user: User = {
    name: "Dev",
    age: 22
};

const myLocation: MyLocation = {
    city: "Pune",
    country: "India"
};

// Function definition
const createUserProfile = (
    user: User,
    location: MyLocation
): string => {
    return `My name is ${user.name} and I am living in city: ${location.city}`;
};

// Function call
const myCompanyInfo: string = createUserProfile(user, myLocation);

console.log(myCompanyInfo);