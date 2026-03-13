// Immediately Invoked Function Expression (IIFE)


(function chai() {
    // Named function IIFE
    console.log((`Database Connected`));
})();
// Here semicolon is important while ending the previous statement
// ()(); : The first () contains the function definition and the second () invokes the function immediately after its definition.
// To avoid global scope pollution, we use IIFE

((name) => {
    // unnamed Arrow function IIFE
    console.log(`IIFE Arrow Function Executed ${" Suman"}`);
})(" Suman");