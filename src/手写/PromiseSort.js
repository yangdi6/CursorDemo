function makeRequest(url, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`请求 ${url} 完成，耗时 ${delay}ms`);
      resolve({ url, data: `响应: ${url}` });
    }, delay);
  });
}

function executeRequestsConcurrently(requests) {
  // 并发发送所有请求
  const promises = requests.map((request, index) =>
    makeRequest(request.url, request.delay).then((result) => ({
      index,
      result,
    }))
  );

  // 等待所有请求完成
  return Promise.all(promises).then((results) => {
    // 按原始顺序排序
    // results.sort((a, b) => a.index - b.index);
    // 提取结果数据
    return results.map((item) => item.result);
  });
}

// 使用示例
const requests = [
  { url: "req4", delay: 1500 },
  { url: "req1", delay: 3000 }, // 最慢，最后完成
  { url: "req2", delay: 1000 }, // 最快，最先完成
  { url: "req3", delay: 2000 },
];

executeRequestsConcurrently(requests).then((results) => {
  console.log("最终结果（按请求顺序）:");
  results.forEach((result, index) => {
    console.log(`结果${index + 1}:`, result);
  });
});
