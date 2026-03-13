// for of
// ["", "", ""]
// [{,}, {}, {}]

// for of loops over iterable objects like arrays and strings

// const arr = ["1", "2", "3", "4", "5"]
// for (const num of arr) {
//     console.log(num)
// }

// const greetings = "Hello"
// for (const greet of greetings) {
//     console.log(`Each char is : ${greet}`)
// }

// maps follow insertion order and store key value pairs (no duplicates allowed in keys)

const map = new Map()
map.set("IN", "India")
map.set("US", "United States")
map.set("FR", "France")
// map.set("IN", "India")
// console.log(map);


// for of loop with maps
for (const [key, value] of map) {
console.log(key, value);
}


// for of loop on objects
const obj = {
    game1: "Igi",
    game2: "Prince of Persia",
    game3: "GTA san andreas"
}
// for (const [key, value] of Object){
//     console.log(key , value);
// }
