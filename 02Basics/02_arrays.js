const marvel_heroes = ["Loki","Thor","Ironman"]
const dc_heroes = ["Batman","SuperMan","FLASH"]
// marvel_heroes.push(dc_heroes)

// console.log(marvel_heroes)  ************Dont use this method*****
// console.log(marvel_heroes[3][2]) *************

// Use of concat
const new_heroes = marvel_heroes.concat(dc_heroes)
// console.log(new_heroes) ****Concat always gives new array

// Use of spread operator
const all_new_hereos = [...marvel_heroes,...dc_heroes]
// console.log(all_new_hereos);

const another_array = [1,2,3,[4,5,6],7,[6,7,[4,5]]]
const another_real_array = another_array.flat(Infinity)
// console.log(another_real_array);

// console.log(Array.isArray("Batman"))
// console.log(Array.from("Superman"))
// console.log(Array.from({name: "Spiderman"}));  Intresting

let Score1 = 100
let Score2 = 200
let Score3 = 300

console.log(Array.of(Score1,Score2,Score3))

