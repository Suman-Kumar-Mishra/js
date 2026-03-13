// for in loops over the keys of an object

// const obj = {
//     js: "JavaScript",
//     py: "Python",
//     rb: "Ruby",
//     swift: "Swift"
// }

// for(const key in obj){
//     console.log(`${key} shortcut is for ${obj[key]}`)
// }


// for in loop on arrays

// const programming = ["JavaScript", "Python", "Ruby", "Swift"]

// for (const key in programming) {
//     console.log(programming[key])
// }

// for in loop on maps(maps are not directly iterable using for in)

const map = new Map()
map.set("IN", "India")
map.set("US", "United States")
map.set("FR", "France")

for(const key in map){
    console.log(key); // prints nothing as maps are not iterable using for in
}

// to iterate over maps use for of loop or forEach method