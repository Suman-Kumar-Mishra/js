// For each loop on arrays (here Callback function is used which does not require function name)


const coding = ["JavaScript", "Python", "C++", "Java", "Ruby"]

coding.forEach( function (item) {
    // console.log(item)
} )

// Arrow function syntax for the same

coding.forEach( (value) => {
    // console.log(value)
})

// Using named function as callback
function printMe(value){
    console.log(value)
}

// coding.forEach(printMe)

// coding.forEach((item, index, arr) => {
//     console.log(item, index, arr)
// } )


/* for each loop on array of objects ,(here also callback function is used),
 (this method is very useful for extracting data from data base responses) */



// const myCoding = [
//     {
//         languagename: "javascript",
//         languageFileName: "js"
//     },
//     {
//         languagename: "java",
//         languageFileName: "java"
//     },
//     {
//         languagename: "python",
//         languageFileName: "py"
//     }
// ]

// myCoding.forEach( (item) => {
//     console.log(item.languagename, item.languageFileName)
// } )