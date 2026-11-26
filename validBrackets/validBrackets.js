function isValidBrackets(s) {
    if (s.length % 2 !== 0) {
        return false;
    }

    const stack = [];

    for (let i = 0; i < s.length; i++) {
        const char = s[i];

        if (char === '(') {
            stack.push(')');
        } else if (char === '[') {
            stack.push(']');
        } else if (char === '{') {
            stack.push('}');
        } else if (stack.pop() !== char) {
            return false;
        }
    }

    return stack.length === 0;
}

console.assert(isValidBrackets('') === true, 'Пустая строка');
console.assert(isValidBrackets('()') === true, 'Пример 1');
console.assert(isValidBrackets('()[]{}') === true, 'Пример 2');
console.assert(isValidBrackets('(]') === false, 'Пример 3');
console.assert(isValidBrackets('([)]') === false, 'Пример 4');
console.assert(isValidBrackets('{[]}') === true, 'Пример 5');
console.assert(isValidBrackets('(((') === false, 'Только открывающие');
console.assert(isValidBrackets(')))') === false, 'Только закрывающие');

console.log('Все проверки пройдены');

module.exports = { isValidBrackets };