console.log("script start");
setTimeout(() => {
  console.log("setTimeout");
}, 0);
setInterval(() => {
  console.log("setInterval");
}, 0);
process.nextTick(() => {
  console.log("nextTick");
});
Promise.resolve().then(() => {
  console.log("promise1");
});
