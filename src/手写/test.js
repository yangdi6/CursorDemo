// const obj={
//     name:"zhangsan"
//     getName()=>{
//         console.log(this.name);
//     }
// }

// obj.getName() //undefined;

// function debounce(fn,wait){
//     let timer=null;
//     return function(...args){
//         if(timer) clearTimeout(timer)
//             timer=setTimeout(()=>{
//               fn.apply(this.args)
//             },wait)
//     }
// }

// function throttle(fn,wait){
//     let timer=null;
//     return function(...args){
//         if(timer) return;
//         timer=setTimeout(()=>{
//             timer=null;
//             fn.apply(this,args)
//         },wait)
//     }
// }

// function throttle(fn,wait){
//     let pre=0;
//     return function(..args){
//         const now=Date.now();
//     }
// }

Function.prototype.myCall = function (ctx, ...args) {
  if (typeof this !== "function") {
    return new TypeError("调用者必须是函数");
  }
  const fn = Symbol("fn");
  ctx[fn] = this;
  const res = ctx[fn](...args);
  delete ctx[fn];
  return res;
};

const arr = ["a", "a", "b", "b", "c", "c", "c"];

const map = arr.reduce((prev, next) => {
  if (prev[next]) {
    prev[next]++;
  } else {
    prev[next] = 1;
  }
  return prev;
}, {});
console.log(map);

console.log(Array.from(new Set(arr)));

console.log(arr.filter((item, index) => arr.indexOf(item) === index));
