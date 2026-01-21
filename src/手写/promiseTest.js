const PENDING = "pending";
const FULFILLED = "fulfilled";
const REJECTED = "rejected";
class myPromise {
  #status = PENDING;
  #result = null;
  #onfullfilledCallbacks = [];
  #onrejectedCallbacks = [];
  constructor(exec) {
    try {
      exec(this.resolve.bind(this), this.reject.bind(this));
    } catch (error) {
      this.reject(error);
    }
  }
  // 异步函数
  #microTask(fn) {
    // 判断是不是node环境
    if (process && process.nextTick) {
      process.nextTick(fn);
    } else if (typeof MutationObserver !== "undifined") {
      const ob = new MutationObserver(fn);
      const textNode = document.createTextNode(1);
      ob.observe(textNode, {
        characterData: true,
      });
      textNode.textContent = 2;
    } else {
      setTimeout(fn, 0);
    }
  }

  resolve(value) {
    if (this.#status !== PENDING) return;
    this.#status = FULFILLED;
    this.#result = value;
    if (this.#onfullfilledCallbacks.length > 0) {
      this.#onfullfilledCallbacks.forEach((cb) => {
        this.#microTask(() => {
          cb && cb(value);
        });
      });
    }
  }
  reject(reson) {
    if (this.#status !== PENDING) return;
    this.#status = REJECTED;
    this.#result = value;
    if (this.#onrejectedCallbacks.length > 0) {
      this.#onrejectedCallbacks.forEach((cb) => {
        this.#microTask(() => {
          cb && cb(reson);
        });
      });
    }
  }
  then(onfulfilled, onrejected) {
    return new myPromise((resolve, reject) => {
      if (typeof onfulfilled !== "function") {
        onfulfilled = () => {};
      }
      if (typeof onrejected !== "function") {
        onrejected = () => {};
      }
      if (this.#status === PENDING) {
        this.#onfullfilledCallbacks.push(onfulfilled);
        this.#onrejectedCallbacks.push(onrejected);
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
console.log("第二步");
let p = new myPromise((resolve, reject) => {
  console.log("第一步");
  setTimeout(() => {
    console.log("8888");

    resolve(1);
  }, 0);
});
p.then((res) => {
  console.log(res);
});
console.log("第三步");

Promise.all;
