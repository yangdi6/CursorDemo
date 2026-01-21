const Websocket = require("ws");
const wss = new Websocket.Server({ port: 8080 });

wss.on("connection", function connection(ws) {
  console.log("客户端连接成功");
  ws.on("close", () => {
    console.log("客户端断开连接");
  });
});
