String.prototype._replace = function () {
  const arr = this.split(" ");
  const index = arr.find("xiaomi.com");
  console.log(index);

  arr[index] = "mi.com";
  return arr.join(" ");
};
let str = "host is xiaomi.com xiaomi.com";
console.log(str._replace());
