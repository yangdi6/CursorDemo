Promise.Myall = function (primsieArr) {
  return new Promise((resolve, reject) => {
    const promiseArr = Array.from(promiseArr);
    if (promiseArr.length === 0) {
      resolve([]);
    }
    const result = [];
    const completeCount = 0;
    promiseArr.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((res) => {
          result[index] = res;
          completeCount++;
          if (completeCount === promiseArr.length) {
            resolve(result);
          }
        })
        .catch((err) => {
          reject(err);
        });
    });
  });
};

Promise.customAll = function (pArr) {
  return new Promise((resolve, reject) => {
    const promiseArr = Array.from(pArr);
    if (promiseArr.length === 0) {
      resolve([]);
    }
    const result = [];
    const completeCount = 0;
    promiseArr.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((res) => {
          reslut[index] = res;
          completeCount++;
          if (completeCount === promiseArr.length) {
            resolve(result);
          }
        })
        .catch((error) => {
          reject(error);
        });
    });
  });
};
