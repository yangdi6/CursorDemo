function Person(name) {
  this.name = name;
  //   return { a: 1, b: 2 };
}

const p = new Person("张三");
console.log(p);

function myNew(constructor, ...args) {
  // 根据constructor原型创建一个对象
  const obj = Object.create(constructor.prototype);

  // 绑定this并执行构造函数

  const res = constructor.apply(obj, args);

  // 判断返回值类型

  return typeof res === "object" && res !== null ? res : obj;
}

function myNew2(construtor, ...args) {
  const obj = Object.create(constructor.prototype);
}
