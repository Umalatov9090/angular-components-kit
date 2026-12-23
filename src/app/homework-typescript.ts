// Домашнее задание TypeScript № 3–10

// 1. Интерфейс пользователя

interface IUser {
    id: number;
    name: string;
    age?: number;
}

// 2. Интерфейс администратора, который расширяет IUser

interface IAdmin extends IUser {
    role: string;
    permissions: string[];
}

// 3. Переменные с ограниченными значениями

let uploadStatus: "loading" | "success" | "error" = "loading";

let textFormat: "uppercase" | "lowercase" | "capitalize" = "uppercase";

// 4. Функция сложения двух чисел

function sum(a: number, b: number): number {
    return a + b;
}

// 5. Функция форматирования текста

function formatText(
    text: string,
    format: "uppercase" | "lowercase" | "capitalize"
): string {
    if (format === "uppercase") {
        return text.toUpperCase();
    } else if (format === "lowercase") {
        return text.toLowerCase();
    } else {
        return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    }
}

// 6. Функция удаления символа из строки

function removeSymbol(text: string, symbol: string): string {
    return text.split(symbol).join("");
}

// 7. Массив пользователей

const users: IUser[] = [
    { id: 1, name: "Ahmed", age: 25 },
    { id: 2, name: "Ali", age: 17 },
    { id: 3, name: "Omar", age: 30 },
    { id: 4, name: "Musa" }
];

// 8. Фильтрация пользователей по возрасту

const adultUsers = users.filter(
    user => user.age !== undefined && user.age >= 18
);

// Проверка работы функций

console.log(sum(10, 20));

console.log(formatText("hello world", textFormat));

console.log(removeSymbol("banana", "a"));

console.log(adultUsers);
