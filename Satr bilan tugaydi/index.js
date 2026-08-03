function solution(str, ending) {
    if (str.endsWith(ending)) {
        return true
    }
    return false
}
console.log(solution('abcde', 'cde')); // true
console.log(solution('abcde', 'abc')); // false
console.log(solution('empty ending', '')); // true
console.log(solution('', 'empty string')); // false
console.log(solution('', '')); // true