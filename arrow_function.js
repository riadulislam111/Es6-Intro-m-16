// console.log(sayGreet("Riadul"));

// function sayGreet(name){
//     return `Hello, ${name}, Good Morning`;
// }


// Arrow function syntax

// const sayGreet = () => {
//     return "somting";
// }


// const sayGreet = (name) => {
//     return `Hello ${name}, Good Morning`;
// } 


// console.log(sayGreet("Riadul"));
const sayGreet = name => `Hello ${name}, Good Morning`;

// const sumFirstThenMultiply = (a, b) => {
//     const sum = a + b;
//     const multiply = sum * 3;
//     return multiply;
// }
const sumFirstThenMultiply = (a, b) => (a + b) * 3;




// console.log(sumFirstThenMultiply(5, 5));
// console.log(sayGreet("Ratul"));

// console.log(this);


const student = {
    name: "Riadul",
    age: 26,
    showName: function() {
        return `Name: ${this.name}, Age: ${this.age}`;
    },
    showNameArrow: () => {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}

// console.log(student.showName());
// console.log(student.showNameArrow());