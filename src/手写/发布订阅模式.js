class Emitter {
  constructor() {
    this.event = {};
  }

  on(eventName, callback) {
    if (!this.event[eventName]) {
      this.event[eventName] = [];
    }
    this.event[eventName].push(callback);
  }
  emit(eventName, ...args) {
    if (!this.event[eventName]) {
      return;
    }
    this.event[eventName].forEach((cb) => {
      cb && cb.apply(this, args);
    });
  }
  off(eventName, callback) {
    if (!this.event[eventName]) {
      return;
    }
    this.event[eventName] = this.event[eventName].filter(
      (cb) => cb !== callback
    );
  }
}

const e = new Emitter();

e.on("add", (a, b) => {
  console.log(a + b);
});
e.emit("add", 1, 2);
