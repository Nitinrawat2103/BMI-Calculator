// const tinderUser = new Object()
const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "sam"
tinderUser.isLoggedIn = false
// console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname:{
           firstname: "hitesh",
           lastname: "rawat"
        }
    }
}

// console.log(regularUser.fullname?.userfullname);

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "s" , 4: "f"}
const obj4 = {5: "s" , 6: "f"}


// const obj3 = { obj1 , obj2}
// const obj3 = Object.assign({}, obj1 , obj2 , obj4)
const obj3 = { ...obj1, ...obj2}
// console.log(obj3);


const users = [
    {
        id: 1,
        email:"h@gmail.com"
    },
    {
        id: 1,
        email:"h@gmail.com"
    },
    {
        id: 1,
        email:"h@gmail.com"
    },
]


users[1].email
// console.log(tinderUser);
// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));
// console.log(tinderUser.hasOwnProperty(`isLoggedIn`));


const course = {
    course:"js in hindi",
    price:"999",
    courseInstructor:"hitesh"
}

const {courseInstructor:instr} = course

console.log(instr);


// {
//    " name":"hitesh",
//     "coursename": "js in hindi",
//     "price": "free"
// }
