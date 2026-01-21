function sleep(time) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, time);
  });
}

async function execFunction() {
  console.log("执行函数");
  await sleep(2000);
  console.log("2秒后函数执行完毕");
}
execFunction();

function sleep1(time, callback) {
  setTimeout(callback, time);
}

sleep1(3000, () => {
  console.log("3秒后函数执行完毕");
});
