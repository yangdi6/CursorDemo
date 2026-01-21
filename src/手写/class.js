class Vue {
  constructor(_obj) {
    this._$data = _obj.data;
    this._$el = _obj.el;
  }
}

// 用reducer 取出对象的值
function getValue(obj, expr) {
  return expr.split(".").reduce((prev, next) => {
    return prev[next];
  }, obj);
}
getValue({ a: { b: { c: 1 } } }, "a.b.c"); // 1

function deepClone(obj) {
  // 判断是不是基本类型或者是unll
  if (obj === null || typeof obj !== "object") {
    return obj;
  }
  // 判断是不是数组
  const clone = Array.isArray(obj) ? [] : {};
  for (let key in obj) {
    if (obj.hasownProperty(key)) {
      clone[key] = deepClone(obj[key]);
    }
  }
}
