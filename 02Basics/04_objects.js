// const tinderUser = new Object()  ****singleton object****
const tinderUser = {} 

tinderUser.id = "123User"
tinderUser.name = "kuku"
tinderUser.LoggedIn = false

// console.log(tinderUser);

const regularuser = {
    email:"kuku123@gmail.com",
    fullname:{
        userfullname:{
            firstname:"Sahil",
            lastname:"Raj"
        }
    }
}
// console.log(regularuser.fullname.userfullname.firstname)

const obj1 = {1:"a", 2:"b"}
const obj2 = {3:"c", 4:"d"}
const obj3 = {5:"e", 6:"f"}
// const obj4 = {obj1,obj2,obj3}   ***Wrong approach***
// const obj4 = Object.assign({},obj1,obj2,obj3) 1st method
const obj4 = {...obj1,...obj2,...obj3}  

// console.log(obj4)

// console.log(Object.keys(tinderUser))
// console.log(Object.values(tinderUser))
// console.log(Object.entries(tinderUser))
// console.log(Object.hasOwnProperty('name'))


// ****Object Destructuring***


const course = {
coursename: "Js in Hindi",
price: "1000",
courseinstructor:"Mishra"
}
// course.courseinstructor
const {courseinstructor : instructor} = course

// console.log(courseinstructor)
console.log(instructor)
