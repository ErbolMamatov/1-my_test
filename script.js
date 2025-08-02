// 🧠 Задача 1: Найти наибольшее число в массиве
// Условие:
// Дан массив чисел. Найди и выведи наибольшее из них.
    //* let numbers = [3, 17, 9, 42, 5]; *//

let numbers = [3, 17, 9, 42, 5];
let max = numbers[0];

for (let i = 1; i < numbers.length; i++){
  if (numbers[i] > max) {
    max = numbers[i];
  }
}
console.log("Наибольшее число:",max);


// 🧠 Задача 2: Палиндром
// Условие:
// Проверь, является ли слово палиндромом (одинаково читается слева направо и справа налево).
// Примеры палиндромов: "level", "madam"
// Не палиндромы: "hello", "world"

// Пример:

// js
// Копировать
// Редактировать
// let word = "level";

let word = "level";

function isPalindrome(str) {
  let reversed = str.split('').reverse().join('');
  return str === reversed;
}

console.log(isPalindrome(word)); //     TRUEE




// 🧠 Задача 3: Подсчёт гласных
// Условие:
// Напиши функцию, которая получает строку и возвращает количество гласных букв (a, e, i, o, u).
// Пример:

// js
// Копировать
// Редактировать
// vowelCount("hello") // 2

function vowelCount(str) {
    let count = 0;
    let vowels = "aeiouAEIOU";
  
    for (let char of str) {
      if (vowels.includes(char)) {
        count++;
      }
    }
    return count;
  }
  console.log(vowelCount("hello"));
  

// 🧠 Задача 4: Таблица умножения
// Условие:
// Сделай цикл, который выводит таблицу умножения для числа 7.

// Пример вывода:

// python-repl
// Копировать
// Редактировать
// 7 x 1 = 7
// 7 x 2 = 14
// ...
// 7 x 10 = 70

let num = 7;

for (let i = 1; i <= 10; i++) {
  console.log(`${num} x ${i} = ${num * i}`);
}

// 🧠 Задача 5: FizzBuzz
// Условие (классика):
// Выведи числа от 1 до 50, но:

// Если число делится на 3 — выведи "Fizz"

// Если на 5 — выведи "Buzz"

// Если на 3 и на 5 — выведи "FizzBuzz"

// Иначе — само число


for (let i = 1; i <= 50; i++) {
    if (i % 15 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
  