// javascript
// High Level, Dynamically typed, Interpreted, lightweight 
// var, let, const

// var -> hoisted
// let, const -> non hoisted

// var -> same block we can redeclared
// let, const -> in block we can't redeclared

// var, let -> we can declared variable value
// const -> we only declared once

// console.log("Before: " + a);

// const a = 5

// console.log("After: " + a);


// Lexical Scope in JavaScript Definition

// Lexical Scope means that the scope of a variable is determined by its position in the source code (where it is written).

// A closure is formed when an inner function "remembers" and has access to the variables of its outer function’s scope, even after the outer function has finished executing.


// function
// function function_name(args){}

// function fun(){
// const a = 65
// a = 656
//     console.log(a);
    
// }

// const a = 65
// fun()


//  closure
// function outer(){
//     let a = 20
//     // console.log(b);
//     inner()
//     function inner(){
//         let b = 40
//         console.log(a);
//     }
// }
// outer()



// let x = "GrandParent";
// function grandParent() {

//   function parent() {
//     let y = "Parent";

//     function child() {
//       let z = "Child";
//       console.log(x, y, z);
//     }

//     child();
//   }

//   parent();
// }

// grandParent();
// Output: GrandParent Parent Child


// let a = 200
// let b = '200'

// console.log(a !== b);


// 4 keyword
// var vs let vs const
// Hoisting
// Closure
// Lexical Scope
// == vs ===