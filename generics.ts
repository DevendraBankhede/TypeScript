const getValue = <T>(value: T): T => {
    return value;
};

console.log(getValue<number>(10));
console.log(getValue<string>("hello"));
console.log(getValue<boolean>(true));