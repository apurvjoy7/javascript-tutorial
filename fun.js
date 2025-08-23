// Named Function

// function function_name(args){

// }

function add(a, b) {

    let c = a + b;
    return c;
}

// call
add(6, 6);


// name function

// function expression
const functionName = function(a, b) {
   console.log(a - b);
   
};

functionName(5, 6)


// arrow function
const exp = () => {
    // code to execute
};
const fun = (a, b) =>{
    console.log(a + b);
    
}

fun(5, 5)


// setTimeout(()=>{
// console.log('hello');

// }, 2000)




const exp1 = (a, b)=> a * b

function exp2(a, b){
    return a * b
}


console.log(exp1(5, 6));



// Callback Function -> as a argument when a fucntion is passed, then it called callback function

function parent(){
    console.log('parent');
    
}

// high order -> 
// i> aceepting a callback function as an argument
// ii> returns a fucntion


function child(name, parent){ //high order
    console.log(name);
    parent()
}


child('john', parent)



// hign order


function ret(factor) {
    return factor;
  };

function multiplier(factor) {
  return ret(factor)
}
console.log(multiplier(3));
