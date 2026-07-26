function greet(name) {
    let str = "Hello"
    if (name === "Johnny") {
        return "Hello, my love!"
    }
    return `${str}, ${name}!`
}
console.log(greet("Jim"),); "Hello, Jim!"
console.log(greet("Jane"),); "Hello, Jane!"
console.log(greet("Simon"),); "Hello, Simon!"
console.log(greet("Johnny"),); "Hello, my love!"