// async function fn (){
//    console.log(2);
//    const a=await Promise.resolve(3);
//    console.log(a);
//    console.log(4);

// }
// console.log(1);

// fn()
// console.log(5);

function fn1() {
  console.log(this.name);
  return this.name;
}

// console.log(fn1.call({name:'zhangsan'})); // zhangsan

// 手写一个call方法

Function.prototype.myClall = function (ctx, ...args) {
  // 判断调用者是不是函数
  if (typeof this !== "function") {
    throw new TypeError("调用者必须函数");
  }
  // 在ctx创建一个唯一属性
  const fn = Symbol("fn");
  ctx[fn] = this;
  // 执行删除
  const res = ctx[fn](...args);
  delete ctx[fn];
  return res;
};
// 手写bind方法

Function.prototype.myBind = function (ctx, ...args1) {
  if (typeof this !== "function") {
    throw new TypeError("调用者必须函数");
  }
  const fn = this;
  return function (...args2) {
    return fn.apply(ctx, [...args1, ...args2]);
  };
};

function fn2(a, b) {
  console.log(a, b);
}
fn2.myBind({ name: "zhangsan" }, 4)(); // 1 2
// console.log(fn1.myClall({ name: "lisi" })); // lisi
