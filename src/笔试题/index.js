function f() {
  const red = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("红灯");
    }, 3000);
  });
  const y = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("黄灯");
    }, 2000);
  });
  const g = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("绿灯");
    }, 1000);
  });
}

async function start() {
  const p1 = await red;
  console.log(p1);
  const p2 = await y;
  console.log(p2);
  const p3 = await g;
  console.log(p3);
}

fn();
