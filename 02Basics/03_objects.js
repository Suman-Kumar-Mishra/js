// singleton
// Object.create


// object literals

const mysym1 = Symbol("Key1")

const JsUser = {
  name: "Bhavya",
  "full name":"Bhavya Narayan",
  [mysym1]:"mykey1",
  age: 21,
  location:"patna",
  email: "bhavya123@gmail.com",
  isLoggedIn: "false",
  lastlogindays:["Monday","Tuesday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])
// console.log(JsUser["full name"])
// console.log(JsUser[mysym1])

// We can simply change the key value by using . and overwriting

// JsUser.email = "bhavyanaryan23@gmail.com"
// Object.freeze(JsUser) ******use to stop making changes******
// JsUser.email = "bhavyanaryan123@chatgpt.com"
// console.log(JsUser)
JsUser.greeting = function(){
    console.log("Hello Js User");   
}
JsUser.greetingTwo = function(){
    console.log(`Hello Js User,${this.name}`);   
}

console.log(JsUser.greeting())
console.log(JsUser.greetingTwo())