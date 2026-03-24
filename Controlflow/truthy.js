const userEmail= 0

if(userEmail) {
    console.log("got user email");

} else {
    console.log("dont have user email")
}

// falsy values
 
// flase , 0, -0, bigint 0n, "" , null , undefined , NaN

// truthy values
// "0" , "false" , 'false'," " , [] , {} ,function(){}

// if(userEmail.length === 0) {
//     console.log("Array is empty");
// }
 
const emptyObj = {}

if (Object.keys(emptyObj).length === 0 ) {
    console.log("Object is empty");
}

// nullish coalescing operator

let val1;
// val1 = 5 ?? 10
 val1 = null ?? 10 ?? 20

console.log(val1);

// Terniary operator

const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80")