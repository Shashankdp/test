
// function two() {
//     console.log(a);
// }

// function one(){
//     console.log("one",a);
//     a=100;
//     two()
// }

// let a = 123;

// one(two);

// const test = () =>{
//   console.log("Hi shashank");
// }

// test();


const callMe = async () => {
  let prom1 = new Promise((resolve, reject)=>{
    setTimeout(() => {
      resolve("I am resolved");
    }, 1000);
  })

    let res = await prom1;
    console.log(res);
    return 10;
}

let x=callMe();

console.log(x);

 setTimeout(() => {
    console.log(x);
    }, 1000);