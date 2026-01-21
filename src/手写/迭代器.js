// Object.prototype[Symbol.iterator] = function* () {
//   const keys = Object.keys(this);
//   for (let i = 0; i < keys.length; i++) {
//     yield this[keys[i]];
//   }
// };

Object.prototype[Symbol.iterator] = function () {
  const keys = Object.keys(this);
  let index = 0;
  return {
    next: () => {
      if (index < keys.length) {
        return {
          value: this[keys[index++]],
          done: false,
        };
      }
      return {
        value: undefined,
        done: true,
      };
    },
  };
};

var [a, b] = { a: 1, b: 2 };

console.log(a, b);
