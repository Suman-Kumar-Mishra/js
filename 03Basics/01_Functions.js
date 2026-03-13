// function Saymyname (){

// console.log("M");
// console.log("I");
// console.log("S");
// console.log("H");
// console.log("R");
// console.log("A");
// }

// Saymyname()

// function addTwonumbers(number1,number2){
//   console.log(number1 + number2);
    
// }


function addTwonumbers(number1,number2){

    // let result = number1 + number2
    // return result
       return number1+number2
    
}
const result = addTwonumbers(5,2)
// console.log("result:",result);



// when we dont give default value

function LoginuserMessage(username){
    if(!username){
        console.log("Please enter username")
        return
        
    }
    return `${username} just logged in`
}

// console.log(LoginuserMessage("Mishra"))
// console.log(LoginuserMessage(""))
// console.log(LoginuserMessage())



// When we provide default value

function LoginuserMessage(username = "Mishra"){
    if(!username){
        console.log("Please enter username")
        return
        
    }
    return `${username} just logged in`
}
// console.log(LoginuserMessage("Vaishnavi"))


// function CalculateCartPrice(val1,val2,val3,...num1){
function CalculateCartPrice(...num1){
    return num1
}
// console.log(CalculateCartPrice(400,500,200,450,900))

// ******passing an object in function**********8

/*const user = {
    username:"BOt01",
    Price:999

}
function Handleobect(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.Price}`)
    
}
// Handleobect(user)
Handleobect({
    username:"Mishra",
    Price:1666
})*/


// ******Passing an array in function*******8

const myNewarray = [200,400,100,600]

function returnSecondValue(getArray){
    return getArray[2]
}

console.log(returnSecondValue(myNewarray))
// console.log(returnSecondValue([200,400,100,600]))

