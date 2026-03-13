// if

// if(true){

// }
// if(false){

// }

// < , > ,<= ,>= , == ,!= , === , !==

// const temperature = 45
// if(temperature === 46){
//     console.log("It's cold outside")
// } else {
// console.log("It is Hot Outside")
// }


// const score = 50
// if(score > 100){
//     let power = "Fly"
//     console.log(`User Power: ${power}`)
// } else {
//     let power = "Nothing"
//     console.log(`User Power: ${power}`)
// }
// console.log(`User Power: ${power}`) // error power is not defined


// Implicit scope
// const balance = 1000
// if(balance > 0) console.log("User can play"), console.log("User has money") 
// Not recommended way of writing code

// const balance = 1000
// if(balance < 500) {
//     console.log("less than 500");
// } else if(balance < 750) {
//     console.log("less than 750");
// } else if(balance < 900) {
//     console.log("less than 900");
// } else {
//     console.log("less to 1200");
// }
    


const userloggedIn = true 
const debitCard = true
const loggedInWithGoogle = false
const loggedInFromEmail = true

if(userloggedIn && debitCard) {
    console.log("Allowed to buy")
}
if(loggedInWithGoogle || loggedInFromEmail) {   
    console.log("user logged in")
}