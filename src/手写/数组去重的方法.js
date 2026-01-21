const arr = [1, 1, 2, 2, 3, 3];

// const arr1 = [...new Set(arr)];

// console.log(arr1);

const arr2 = arr.filter((item, index) => {
  return arr.indexOf(item) === index;
});
console.log(arr2);

const arr3 = arr.reduce((pre, cur) => {
  return pre.includes(cur) ? pre : [...pre, cur];
}, []);
console.log(arr3);
