let arr = [
  [1, 2],
  [2, 3],
  [["a"], ["b"]],
];

function arrayFlat(arr) {
  let result = [];
  const stack = [...arr];

  while (stack.length) {
    const item = stack.shift();
    if (Array.isArray(item)) {
      stack.unshift(...item);
    } else {
      result.push(item);
    }
  }

  return result;
}

console.log(arrayFlat(arr));
