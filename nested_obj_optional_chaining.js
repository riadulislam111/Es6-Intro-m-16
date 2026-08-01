const user = {
    name: "Riadul",
    age: 26,
    "my-address": "Dhaka, Bangladesh",
    something: [20, 30, 40, 500],
    company: {
        name: "Programming Hero",
        address: {
            location: "Mirpur, Dhaka",
            street: "Mirpur-1",
        }
    }
}

const user2 = {
     name: "Ratul",
    age: 25,
    "my-address": "Dhaka, Bangladesh",
    something: [20, 30, 40, 500],
    // company: {
    //     name: "Programming Hero",
    //     address: {
    //         location: "Mirpur, Dhaka",
    //         street: "Mirpur-1",
    //     }
    // }
}
// Access property : Dot notation and bracket notation
// console.log(user.name, user.age);

// const key = 'company'
// console.log(user[key]);

// console.log(user."my-address");
// console.log(user["my-address"]);



// Optional chaining

// // console.log(user.company.name, user.company.address.location);
// console.log(user2?.company?.name, user2?.company?.address?.location);

// object loop 
// for (const key in user){
//     console.log(key, user[key]);
// }

const keys = Object.keys(user);
const values = Object.values(user);
const entries = Object.entries(user);
// console.log(keys, values, entries);
// console.log(keys);



for (let elem of keys){
    // console.log(elem, user[elem]);
}

for (let elem of entries){
    const [key, value] = elem;
    // console.log(key, value);
}
