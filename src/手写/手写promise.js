const p = new Promise((resolve, reject) => {
  resolve(1);
});
const PENDING = "pending";
const FULFILLED = "fulfilled";
const REJECTED = "rejected";
class myPromise {
  #status = PENDING;
  #result = null;
  #resolveClallbacks = [];
  #rejectClallbacks = [];
  constructor(func) {
    try {
      func(this.resolve.bind(this), this.reject.bind(this));
    } catch (error) {
      this.reject(error);
    }
  }
  // 把方法变成一个一步方法
  #microTask(fn) {
    //如果是node环境
    if (process && typeof process.nextTick === "function") {
      process.nextTick(fn);
    }
    // 浏览器环境
    else if (typeof MutationObserver !== "undefined") {
      const ob = new MutationObserver(fn);
      const textNode = document.createTextNode("1");
      ob.observe(textNode, {
        characterData: true,
      });
      textNode.textContent = "2";
    } else {
      setTimeout(fn, 0);
    }
  }
  resolve(value) {
    if (this.#status !== PENDING) return;
    this.#status = FULFILLED;
    this.#result = value;
    if (this.#resolveClallbacks.length > 0) {
      this.#resolveClallbacks.forEach((cb) => {
        this.#microTask(() => {
          cb(value);
        });
      });
    }
  }
  reject(reson) {
    if (this.#status !== PENDING) return;
    this.#status = REJECTED;
    this.#result = reson;
    if (this.#rejectClallbacks.length > 0) {
      this.#rejectClallbacks.forEach((cb) => {
        this.#microTask(() => {
          cb(reson);
        });
      });
    }
  }
  then(onfulfilled, onrejected) {
    return new myPromise((resolve, reject) => {
      if (onfulfilled && typeof onfulfilled !== "function") {
        onfulfilled = () => {};
      }
      if (onrejected && typeof onrejected !== "function") {
        onrejected = () => {};
      }
      if (this.#status === PENDING) {
        this.#resolveClallbacks.push(onfulfilled);
        this.#rejectClallbacks.push(onrejected);
      }
      if (this.#status === FULFILLED) {
        this.#microTask(() => {
          onfulfilled(this.#result);
        });
      }
      if (this.#status === REJECTED) {
        this.#microTask(() => {
          onrejected(this.#result);
        });
      }
    });
  }
}

const mp = new myPromise((resolve, reject) => {
  console.log("第一步");
  setTimeout(() => {
    console.log("第二步");
    resolve(2);
  }, 0);
});
mp.then((res) => {
  console.log("第三步", res);
});
console.log("第四步");

const p1 = new Promise((resovle, reject) => {
  resolve(1);
});
