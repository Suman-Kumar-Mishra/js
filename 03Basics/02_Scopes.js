let a = 300

if (true) {
let a = 10
const b = 20
// console.log("INNER: ", a)
}
// console.log(a)
// console.log(b);




function one() {
    const username = "Mishra"

    function two (){
        const website = "youtube"
        // console.log(username)
    }
    // console.log(website)

    two()
}
one()




if (true) {
    const usernamename = "Mishra"
    if(usernamename === "Mishra") {
        const website = " Spotify"
        // console.log(usernamename + website)
    }
    //   console.log(website)
}

// console.log(username)



// *****************Intresting********************

console.log(addone(5))
function addone(num){
    return num+1
}
// addone(5)



// addtwo(5)
const addtwo = function(num){
    return num+2
}
console.log(addtwo(5))