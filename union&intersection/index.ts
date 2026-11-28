const userInput: (value: string | number) => string | number =
    (value: string | number): string | number => {

        if (typeof value === "number") {
            return value * 2;
        }
        else if (typeof value === "string") {
            return value.toUpperCase();
        }
        else {
            throw new Error("Invalid input data");
        }
    };

// Function call
console.log(userInput(10));
console.log(userInput("subscribe"));