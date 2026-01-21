const requestArr = [
  { url: "a", delay: 1000 },
  { url: "d", delay: 4000 },
  { url: "b", delay: 2000 },
  { url: "c", delay: 3000 },
];
function makeRequest(url, delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(url);
    }, delay);
  });
}
function execFunction(requestArr) {
  const primiseArr = requestArr.map((request, index) => {
    return makeRequest(request.url, request.delay).then((result) => ({
      result,
      index: index + 1,
      delay: request.delay,
    }));
  });
  return Promise.all(primiseArr).then((res) => {
    return res.sort((a, b) => a.delay - b.delay).map((item) => item.result);
  });
}

execFunction(requestArr).then((res) => {
  console.log(res);
});
