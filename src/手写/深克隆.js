function deepClone(obj) {
  // 判断是不是基本类型或者是null
  if (obj === null || typeof obj !== "object") {
    return obj;
  }
  // 判断是不是数组
  const clone = Array.isArray(obj) ? [] : {};
  for (let key in obj) {
    if (obj.hasownProperty(key)) {
      clone[key] = deepClone(obj[key]);
    }
  }
  return clone;
}


function deepClone(obj){
  // 判断是不是基本数据类型或者是null
  if(obj===null || typeof obj !=='object'){
    return obj
  }
  // 判断是不是数组
  const result = Array.isArray(obj)?[]:{}

  for(let key in obj){
    if(obj.hasownProperty(key)){
      result[key] = deepClone(obj[key])
    }
  }
  return result
}




// 统计数组中出现的次数最多的元素 用reduer
function most(arr) {
  const map = arr.reduce((prev, next) => {
    if (prev[next]) {
      prev[next]++;
    } else {
      prev[next] = 1;
    }
    return prev;
  }, {});
  let max = 0;
  let res = null;
  for (let key in map) {
    if (map[key] > max) {
      max = map[key];
      res = key;
    }
  }
  return res;
}

console.log(most([1, 2, 3, 4, 5, 1, 2, 1, 1, 1, 3, 4, 5, 6, 7, 8, 9]));




















const arr=[1,1,2,2,3,4,5]

const map=arr.reduce((prev,next)=>{
    if(prev[next]){
        prev[next]++
    }else{
        prev[next]=1
    }
    return prev
    }
},{})
console.log(map);



