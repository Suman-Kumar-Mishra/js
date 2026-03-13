const name = "Mishra"
const repoCount = 80

console.log(name+repoCount)
console.log(`Hello my name is ${name} and my repocount is ${repoCount}`)


const gamename = new String("mis_hra_hh")
console.log(gamename[0])
console.log(gamename.__proto__)

console.log(gamename.length)
console.log(gamename.toUpperCase())
console.log(gamename.charAt(2))
console.log(gamename.indexOf("r"))

const newString = gamename.substring(0,6)
console.log(newString)

const anothername = gamename.slice(-8,4)
console.log(anothername)

const yourname = "   bhavya"
console.log(yourname)
console.log(yourname.trim())

const url = "https://hitesh.com/hitesh%20chaudhry"
console.log(url.replace("%20",""));
console.log(url.includes("hitesh"))
console.log(url.includes("sundar"))
console.log(gamename.split("_"));
