const myNums = [1, 2, 3]

// const myTotal = myNums.reduce((accumulator, currentValue) => {
//     console.log(`accumulator: ${accumulator} and currentValue: ${currentValue}`);
//   return accumulator + currentValue
// }, 0)


const myTotal = myNums.reduce( (acc, currval) => acc + currval, 0) 

console.log(myTotal)



// const shoppingCart = [
//     { item: 'apple', price: 0.99 },
//     { item: 'banana', price: 1.29 },
//     { item: 'orange', price: 0.79 },
// ]

// const cartTotal = shoppingCart.reduce( (acc, currval) => acc + currval.price, 0)

// console.log(cartTotal)