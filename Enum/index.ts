enum Roles {
    user = "user",
    admin = "admin"
}

type LoginDetails = {
    name?:string;
    email:string;
    password:string;
    role:Roles
}

const user1:LoginDetails = {
    name:"Dev",
    email:"Dev@gmail.com",
    password:"qwer",
    role:Roles.admin
}

const user2:LoginDetails = {
    email:"Devndra@gmail.com",
    password:"qfghr",
    role:Roles.user
}

const isAdmin : (user1: LoginDetails) => string = (user1:LoginDetails) : string => {
    const {name,email, role} = user1;
     return role === "admin" ? `${email} is allow to edit the website` : `${name} is not allow to edit the website`
}

// console.log( ...data: isAdmin(user: user1));
// console.log( ...data: isAdmin(user: user2));
