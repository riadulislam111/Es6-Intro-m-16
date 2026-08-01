// object methods: keys , values, entries, seal, freeze

const user = {
    name: "John Doe",
    age: 34,
    id: 5345435
}

const keys = Object.keys(user);
const values = Object.values(user);
const entries = Object.entries(user);
// console.log(keys, values, entries);


// for(let elem of keys){
//     console.log(elem, user[elem]);
// }

// for(let elem of entries){
//     const [key, value] = elem;
//     console.log(key, value);
// }


// delete method 
// delete user.id;
// delete user.age;
// console.log(user);


// seal method 
// Add and delete not allowed, but update is allowed
const bankAccount = {
    accountNumber: "345345435",
    balance: 5000
}

Object.seal(bankAccount);
delete bankAccount.accountNumber
bankAccount.nomineeName = "Riadul"
bankAccount.balance = 6000
// console.log(bankAccount)





// freeze method 
// add , edit and delete not allowed

const birthCertificate = {
    name: "Riadul",
    birthDate: "05-10-2025",
    cerNumber: "3454353454",
}

Object.freeze(birthCertificate);
delete birthCertificate.cerNumber;
birthCertificate.cerNumber = "34";
birthCertificate.new = "test";

// console.log(birthCertificate)
