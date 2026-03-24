// if
const isUserloggedIn = true
const temprature = 41

// if ( temprature <50){
//     console.log("less than 50");

// } else{
    
//     console.log("temprature is greater than 50");
// }

// const score = 200
// if(score>100){
//     let power = "fly"
//     console.log(`user power : ${power}`);

// }
//     console.log(`user power : ${power}`);

const balance = 1000

// if(balance > 500 ) console.log("test");

// if(balance < 500) {
//     console.log("less than 500");
// } else if (balance < 750) {
//     console.log("less than 750");

// } else if (balance <900 ){
//     console.log("less than 750");
// } else {
//     console.log("less than 1200");
// }

const userLoggesIn = true
const debitCard = true
const loggedInFromGoggle = false
const loggedInFromEmail = true

if( userLoggesIn && debitCard) {
    console.log("allow to buy course");
}

if (loggedInFromGoggle || loggedInFromEmail) {
    console.log("user logged in");
}