

// дз 1
// 1.
let grades = [5, 3, 4, 5, 2, 5, 4];
let sum = grades.reduce((total, grade) => {
    return total + grade;
}, 0);
// console.log(sum);

let average = sum / grades.length;
console.log(average);

let numFives = grades.filter(grade => grade === 5);
console.log(numFives.length);

// 2.
let words = ["people", "coffee", "papa", "mama", "dog", "laptop", "rainbow"];
let wordsFilter = words.filter(word => word.length > 4);
console.log(wordsFilter);

let upperWords = wordsFilter.map(word => word.toUpperCase());
console.log(upperWords);

// 3.
let title = document.getElementById("title");
title.textContent = "Hello, World!";
document.body.style.backgroundColor = "lightgreen"

let image = document.querySelector("img");
image.style.width = "600px";
image.style.height = "auto";



// Урок 1. Решение задач по массивам. DOM - введение. Получение тегов


// let nums = [1, 2, 3, 4, 5, 3, 5, 6, 7, 8, 0, 3]
// console.log(nums[0], nums[nums.length - 1]);
// console.log(nums.length);

// // nums[nums.length - 1] - Способ получения последнего элемента массива


// Добавьте число в конец массива, а потом удалите первое число из массива.Выведите массив в консоль.


// nums.push(8);
// nums.shift();
// console.log(nums);


// Выведите в консоль все четные числа из массива


// console.log(nums.filter(num => num % 2 === 0));

// Умновь все числа массива на 2 потом оставь только те что больше 8

// console.log(nums.map(n => n * 2).filter(n => n > 8));
// console.log(nums.filter(nums =>  8));

// console.log(nums.map((num, index, array) => {
//     return num * 2;
// })
// .filter((num) => {
//     return num >= 8;
// }),
// );



// Тема: DOM - введение. Получение тегов


// let titleById = document.getElementById("title");
// console.log(title); 
// console.log(titleById);

// let titleByClassName = document.getElementsByClassName("title");
// console.log(titleByClassName);
// let titleByTagName = document.getElementsByTagName("h1");
// console.log(titleByTagName);

// let titleByQuerySelector = document.querySelectorAll(".title");
// title.textContent = "Hello, World!";
// title.style.color = "red";
// title.style.backgroundColor = "blue"
// let titleByQuerySelector = document.querySelectorAll(".title");
// console.log(titleByQuerySelector);
