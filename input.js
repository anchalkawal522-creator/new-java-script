//  const readline = require("readline");

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout
// });
// rl.question("Enter a number: ", (num) =>{
// if(num%2 ==0){

//   console.log("the number is even")
// }
// else{
//   console.log("the number is odd")
// }})

//  const readline = require("readline");

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout
// });
// rl.question("Enter a number: ", (num) =>{
//     if(num<0){
//   console.log("the number is negative")
// }
// else if(num==0){
//   console.log("the number is zero")
// }
// else {
//   console.log("the number is positive")
// // }
// }})

// greater then


// const readline =require("readline");
// const rl = readline.createInterface({
//     input:process.stdin,
//     output:process.stdout

// })
// rl.question("enter a number:",(a)=>{
// rl.question("enter a number:",(b)=>{
//     a= Number(a)
//     b=Number(b)
// if (a>b){
//     console.log("a is bigger then b")
// }
// else {
//     console.log("b is bigger then a")
// }
// })})

// less then
//  const readline =require("readline");
// const rl = readline.createInterface({
//     input:process.stdin,
//     output:process.stdout

// })
// rl.question("enter a number:",(a)=>{
// rl.question("enter a number:",(b)=>{
//     a= Number(a)
//     b=Number(b)
// if (a<b){
//     console.log("b is bigger then a")
// }
// else {
//     console.log("a is bigger then b")
// }
// })})

const readline =require("readline")
const rl= readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
rl.question("enter a number:",(num)=>{
    if(num%4==0){
        console.log("this is leap year")

    }
    else if(num%100==0){
        console.log("this is not leap year")
    }
    else if(num%400==0)
    {
        console.log("this is leap year")
    }
    else{
        console.log("this is not leap year")
    }
})

// 
// 
// const { stdout } = require("process");


// result
// const readline= require("readline");
// const { createInterface } = require("readline/promises");
// const rl=readline.createInterface({
//     input:process.stdin,
//     output:stdout
// })
//  rl.question("enter a number:",num=>{
//     if(num>=50){
//         console.log("pass")
//     }
//     else{
//         console.log("fail")
//     }
// })


// 
// grade
// const readline= require("readline");
// const rl= readline.createInterface({
//     input:process.stdin,
//     output:process.stdout
// })
// rl.question("enter the num:"num=>)