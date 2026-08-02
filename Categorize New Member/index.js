function openOrSenior(data) {
    return data.map((arr) => {
        let age = arr[0]
        let handicap = arr[1]

        if (age >= 55 && handicap > 7) {
            return "Senior"
        }
        return "Open"
    })
}
console.log(openOrSenior([[45, 12], [55, 21], [19, -2], [104, 20]])) // ['Open', 'Senior', 'Open', 'Senior'])
console.log(openOrSenior([[3, 12], [55, 1], [91, -2], [53, 23]])) // ['Open', 'Open', 'Open', 'Open'])
console.log(openOrSenior([[59, 12], [55, -1], [12, -2], [12, 12]])) // ['Senior', 'Open', 'Open', 'Open'])
