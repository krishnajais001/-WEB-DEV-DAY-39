// ITERATING AN ARRAY
// let number = [10,20,30,40,50];
// for(let value of number){
//     console.log(value);
// }

// number.forEach(function (num){
//     console.log(num);
// })

// number.forEach( num=>console.log(num));

// Joining Arrays
// let number = [10,20,30,40,50];
// console.log(number);

// const joined = number.join('-');
// console.log(joined);

// Split
// let message = `This is my frist message`;
// let parts = message.split(' ');
// console.log(parts)

// JS BASICS - CLASS IV
// printCounting(10);
// function printCounting(num){
//     for(let val = 0 ; val <= num ; val++) {
//         console.log(val);
//     }
     
// }

// run();
// function declaration
function run(){
    console.log('running');
}

// run();

// Named function assignemnt
// let stand = function wal(){
//     console.log('Walking');
// }
// stand();

// Annonymous function assignemnt  
// let stand = function (){
//     console.log('Walking');
// }
// WakeLock(); not allowed
// stand(); // hoisting not allowed in assignment function

// let jump = stand;
// jump();

// let x = 1;
// x ='a'; // it is allowed

// function sum(a,b){
//     return a + b ;
// }
// console.log(sum(1,2));
// console.log(sum(1)); // number + undefined = NaN -> Not a Number
// console.log(sum()); // undefine+ undeifne = NaN
// console.log(sum(1,2,3,34,4));


// function sum(a,b){
//     console.log(arguments);
//     return a + b ;
// }
// sum(1,2);

// function sum(num,value,...arg){
//     console.log(num);
//     console.log(value);
//     console.log(arg);
// }

// sum(1,2,3,4,5,6)

// Default Parameter
// function intrest(p,r=5,y=10){
//     return (p*r*y)/100;
// }
















// console.log(intrest(1000,8));

// let person ={
//     fName:"Krishna",
//     lName:"Jaiswal",
//     get fullName(){
//     return `${person.fName} ${person.lName}`;
//     },
//     set fullName(value){
//         let parts = value.splits(' ');
//         this.fName=parts[0];
//         this.lName=parts[1];
//     }
// };

// console.log(person);

// function fullName(){
//     return `${person.fName} ${person.lName}`;
// } 
// issue -> read only



// getter setter
// getter -> acces propeties
// setter -> chnage or mutate propeties

let person ={
    fName:"Krishna",
    lName:"Jaiswal",
    get fullName(){
    return `${person.fName} ${person.lName}`;
    },
    set fullName(value){
        let parts = value.split(' ');
        this.fName=parts[0];
        this.lName=parts[1];
    }
};
console.log(person.fullName);
