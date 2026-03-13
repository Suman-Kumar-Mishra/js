const user = {
    username: "Mishra",
    price:500,
    welcomeMessage: function() {
        console.log(`${this.username} , welcome to the website`)
        console.log(this);
        
    }


}
// user.welcomeMessage()
// user.username = "SKMishra"
// user.welcomeMessage()

// console.log(this);




// function chai() {
//     let username = "Mishra"
//     console.log(this.username);
    
// } 
// chai()




// const chai = function() {
//     let username = "Mishra"
//     console.log(this.username);
    
// } 
// chai()


const chai = () => {
    let username = "Mishra"
    console.log(this.username);
}
// chai()

// **************Basic arrow function(Explicit return)******************


// const addtwo = (num1, num2) => {
//     return num1 + num2
// }

// *************Implicit return****************

// const addtwo = (num1, num2) => num1 + num2
// console.log(addtwo(5, 10))

// const addtwo = (num1, num2) => (num1 + num2)
// console.log(addtwo(5, 10));

// const addtwo = (num1, num2) => ({username: "Mishra"})

// const myArray = [2,5,3,7,8]
// myArray.forEach()

