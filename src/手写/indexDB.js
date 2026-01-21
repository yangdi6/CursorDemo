// const dbName = "myDatabase";
// const dbVersion = 1; // 版本号必须是整数

// const request = indexedDB.open(dbName, dbVersion);

// request.onerror = (event) => {
//   console.error("数据库打开失败:", event.target.error);
// };

// request.onsuccess = (event) => {
//   const db = event.target.result;
//   console.log("数据库连接成功");
//   // 可以在这里执行数据库操作
// };

// request.onupgradeneeded = (event) => {
//   const db = event.target.result;

//   // 检查对象存储是否存在
//   if (!db.objectStoreNames.contains("users")) {
//     // 创建对象存储
//     const store = db.createObjectStore("users", {
//       keyPath: "id", // 主键
//       autoIncrement: true, // 自动生成ID
//     });

//     // 创建索引
//     store.createIndex("name_idx", "name", { unique: false });
//     store.createIndex("email_idx", "email", { unique: true });

//     console.log("数据库结构初始化完成");
//   }
// };

const map = new Map();

map.set("a", 1);
map.set("b", 2);
map.set("c", 3);
console.log(map.keys().next().value);
