function fn() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("请求一");
    }, 3000);
  });
}

async function execFunciton() {
  const reslt = await fn();
}
const arr = [];
function send(url) {
  return new Promise((resolve, reject) => {
    arr.push(ulr);
    // 发送请求
  });
}

axios.interceptors.response.use((config) => {
  const reslult = [];
  return reslult;
});
