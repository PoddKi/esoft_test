function deepClone(value, hash = new WeakMap()) {
    
    if (value === null || typeof value !== 'object') {
        return value;
    }

    if (hash.has(value)) {
        return hash.get(value);
    }

    if (value instanceof Date) {
        return new Date(value.getTime());
    }

    if (value instanceof RegExp) {
        const clone = new RegExp(value.source, value.flags);
        clone.lastIndex = value.lastIndex;
        return clone;
    }

    if (value instanceof Map) {
        const clone = new Map();
        hash.set(value, clone);
        value.forEach((val, key) => {
            clone.set(deepClone(key, hash), deepClone(val, hash));
        });
        return clone;
    }

    if (value instanceof Set) {
        const clone = new Set();
        hash.set(value, clone);
        value.forEach((val) => {
            clone.add(deepClone(val, hash));
        });
        return clone;
    }

    const prototype = Object.getPrototypeOf(value);
    const clone = Array.isArray(value) ? [] : Object.create(prototype);

    if (Array.isArray(value) && prototype !== Array.prototype) {
        Object.setPrototypeOf(clone, prototype);
    }

    hash.set(value, clone);

    for (const key of Reflect.ownKeys(value)) {
        const descriptor = Object.getOwnPropertyDescriptor(value, key);
        if ('value' in descriptor) {
            descriptor.value = deepClone(descriptor.value, hash);
        }
    Object.defineProperty(clone, key, descriptor);
    }

    return clone;
}

class Person {
    constructor(name) {
        this.name = name;
    }
    greet() {
        return `Hello, ${this.name}`;
    }
}

const sym = Symbol('id');
const original = new Person('Alice');
original.nested = { arr: [1, { a: 2 }] };
original.date = new Date('2026-01-01');
original.regex = /test/gi;
original.map = new Map([[{ k: 1 }, { v: 2 }]]);
original.set = new Set([{ item: 1 }]);
original[sym] = { secret: 42 };
original.fn = () => 'ok';
original.self = original;

const copy = deepClone(original);

copy.nested.arr[1].a = 99;
copy.date.setFullYear(2030);
copy[sym].secret = 0;

console.assert(copy !== original, 'Ссылка на корень должна отличаться');
console.assert(copy instanceof Person, 'Прототип должен сохраняться');
console.assert(copy.greet() === 'Hello, Alice', 'Методы прототипа должны работать');
console.assert(original.nested.arr[1].a === 2, 'Вложенные объекты не должны мутировать');
console.assert(original.date.getFullYear() === 2026, 'Date должна копироваться глубоко');
console.assert(copy.regex instanceof RegExp && copy.regex !== original.regex, 'RegExp должен копироваться');
console.assert(copy.map instanceof Map && copy.map !== original.map, 'Map должен копироваться');
console.assert(copy.set instanceof Set && copy.set !== original.set, 'Set должен копироваться');
console.assert(original[sym].secret === 42 && copy[sym].secret === 0, 'Symbol-свойства должны копироваться глубоко');
console.assert(copy.fn() === 'ok', 'Функции должны копироваться');
console.assert(copy.self === copy, 'Циклическая ссылка должна указывать на копию');

console.log('Все проверки пройдены');

module.exports = { deepClone };