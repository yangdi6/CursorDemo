// 实现节流函数

function throttle(fn, wait) {
  // 初始时间
  let pre = 0;
  return function (...args) {
    const now = Date.now();
    if (now - pre > wait) {
      pre = now;
      fn.apply(this, args);
    }
  };
}

function throttle2(fn, wait) {
  let timer = null;
  return function (...args) {
    if (timer) return;
    timer = setTimeout(() => {
      timer = null;
      fn.apply(this, args);
    }, wait);
  };
}
// 手写防抖函数
function debounce(fn, wait) {
  let timer = null;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, wait);
  };
}
window.addEventListener(
  "resize",
  throttle(() => {
    console.log("resize");
  }, 2000)
);
