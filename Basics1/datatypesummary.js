const score = 100
const scorevalue = 100.3

const isLoggedin = false 
const outsideTemp = null
let userEmail ;

const id = Symbol('123')
const anotherId = Symbol('123')
console.log(id === anotherId);

// const bigNumber = 345677765467n

// Array , Objects, Function 

const heros = ["Batman" , "Madman"];
let myObj = {
  name : "Nitin",
  age: 22 ,
}
 
const myFunction = function(){
    console.log("hello nitin");
}

console.log(typeof heros);

// ++++++++++++++++++++++++

// Stack (primitive) , Heap ( Non - primitive)

let myYoutubename = "chaiaurcode"

let anothername = myYoutubename
anothername = "nitinrawat"

console.log(myYoutubename);
console.log(anothername);

let userOne = {
    email: "user@gmail.com",
    upi: "user@ybl"
}

let userTwo = userOne

userTwo.email = "nitin@gmail.com"

console.log(userOne.email);
console.log(userTwo.email);