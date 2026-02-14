// Promise.resolve(50)
// .then(x=>{
//   return x*2;
// })
// .then(y=>{
//   console.log(y);
// })


console.log(1);

setTimeout(()=>console.log(2),5000);

Promise.resolve().then(()=>console.log(3));


console.log(4);
setTimeout(()=>console.log(5),6000);

