// java script is dynamically type language
//  Primitive Datatype  =>(call by value)
//  7types : string, number, boolean, null, undefined, symbol, BigInt

// Examples

// const score = 100
// const scorevalue = 100.3

// const isLoggedIn = false
// const outsideTemp = null
// let userEmail = 

// const id = Symbol("123")
// const anotherid = Symbol("123")
// console.log( id === anotherid)

// const bigNumber = 22631626126215151451551n
// console.log( typeof bigNumber)  typeof is a fuction use to check

// Reference ( Non primitive datatype) =>(call by reference)
// arrays, objects, function

// Examples

// const heros = [ "Shaktiman", " Chota Bheem"]  Array

// let myobj = {
// name : " bruhh"  (Object)
// age : " 22"
// }

// const myfunction = function(){
//     console.log(" Wake up to Reality") 
// }
// console.log( typeof myfunction) if we check data type of fuction it will give object function


// *****************************************************************************************


// Stack(Primitive) => here we get a copy
// Heap(Non - Primitive) => Here we get refrence (original value)

// Example of stack
// let myGamingname = "Danav Op"

// let anothername = myGamingname
// anothername = "Mishra"

// console.log(myGamingname)
// console.log(anothername)

// Example of Heap
let userOne = {
    emailid : "user1@google.com",
    upi : "user@paypal"

}

let userTwo = userOne

userTwo.emailid = "user2@google.com"

console.log(userOne.emailid)
console.log(userTwo.emailid)