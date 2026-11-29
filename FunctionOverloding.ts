
function add<T, U>(a: T, b: U, c: boolean): void {
    console.log(typeof a);
    console.log(typeof b);
    console.log(typeof c);

    console.log(a, b, c);
}

add<number, string>(5, "Dev", true);

add<string, boolean>("Hello", true, false);
