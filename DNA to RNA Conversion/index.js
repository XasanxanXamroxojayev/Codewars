function DNAtoRNA(str) {
    let result = ""
    for (let value of str) {
        if (value === "T") {
            result += value.replace("T", "U")
        }
        else {
            result += value
        }
    }
    return result
}
console.log(DNAtoRNA("TTTT")); "UUUU"
console.log(DNAtoRNA("GCAT")); "GCAU"
console.log(DNAtoRNA("GACCGCCGCC")); "GACCGCCGCC"