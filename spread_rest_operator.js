// Spread and rest operator 

let numbers = [10, 20, 30, 40, 50, 1000];

// console.log(...numbers);
// console.log(10, 20, 30, 40, 50);
// console.log(...numbers, 34,546);


let maxNumber = Math.max(...numbers);
let minNumber = Math.min(...numbers);
// console.log(maxNumber);
// console.log(minNumber);

// let numbers2 = numbers;
let numbers2 = [...numbers, 45,67];
numbers.push(1000)

// console.log(numbers2);









let students = {
    name: "Riadul",
    age: 26
}

// console.log(...students);

// let students2 = students;
let students2 = {...students, gpa: 4.00}
students.someting = "test";

// console.log(students2);



// Rest operator

function sum (a, b, c, ...restNumbers){
    // console.log(restNumbers , "restNumbers");
    let sum = 0;
    for(let number of restNumbers){
       sum += number;
    }
    
    return a + b + c + sum;
}

// console.log(sum(12,23,34,45,56,56,567,67,45,45,34,23,43));