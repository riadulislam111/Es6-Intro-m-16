// Destructuring for array

const numbers = [10, 20, 30, 40, 50];
// const ten = numbers[0];
// const tewnty = numbers[1];
const [ten, twenty, , , fifty] = numbers;
// console.log(ten, twenty, fifty);


// Destructuring for object

const student = {
    name: 'Riadul',
    roll: 29,
    age: 34,
    marks: {
        physics: 45,
        philosophy: 55,
        math: 23
    }
}

const {age, name: fullName, marks: {physics, math}} = student;
// console.log("Age:", age, "Full Name:", fullName, "Physics:", physics, "Math:", math);