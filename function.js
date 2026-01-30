// function test() {
//   console.log("Before");
//   console.log("After"); 
//   return;
//   console.log("end hare")
// }

// test();

// function declaration
// function all(a,b){
//   console.log(a-b)
// }
// all(7,9);

// arrow function
// let result = (a, b) =>
//    {
//   return a-b;

// }
// console.log(result(8,9))


// 
// 
// let fun=(a,b) => a-b;
// console.log(fun(5,8))

// 
// Anonymous Function
//  let x=function(a,b){
//   console.log(a+b)
// console.log(a-b)
// console.log(a*b)
//  }
//  (6,9);

// iife
// let a=function (a=33,b=343){
//   console.log(a+b)  
// }
// a();

// even odd


// let num=16.2;
// if(num%2 ==0){

//   console.log("the number is even")
// }
// else{
//   console.log("the number is odd")
// }


// 

// let num=-2;

// if(num<0){
//   console.log("the number is negative")
// }
// else if(num==0){
//   console.log("the number is zero")
// }
// else {
//   console.log("the number is positive")
// }

// let a=85;
// let b="95.5";
// if(a>b){
//   console.log(a)
// }
// else{
//   console.log(b)
// }

// 
// 

// let a=5;
// let b=3;
// if(a<b){
//   console.log(a)
// }
// else{
//   console.log(b)
// }

// let year=2000;
// if(year%100==0){
//   console.log("this is not leap year")
// }
// else if(year %4==0){
//   console.log("this is leap year")

// }
// else if(year%400==0){
//   console.log("this is leap year")


// }
// else{
//   console.log("this is not leap year")
// }

// 
// 
// let age=56;
// if(age>=18){
//   console.log("you are eligible for voting")
// }
// else{
//   console.log("your not eligible for voting")
// }

// let marks=50;
// if(marks<=40){
//   console.log("fail")
// }
// else{
//   console.log("pass")
// }

// let marks=60;
// if (marks>=90){
//   console.log("grade a")
// }
// else if(marks>=75){
//   console.log("grade b")
// }
// else if(marks>=60){
//   console.log("grade b")
// }
// else{
//   console.log("fail")
// }
 const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a number: ", (num) => {

  if (num % 5 === 0 && num % 11 === 0) {
    console.log("Divisible by both 5 and 11");
  } else {
    console.log("Not divisible by both 5 and 11");
  }

  rl.close();
});


