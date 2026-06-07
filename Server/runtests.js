const { MongoMemoryServer } = require("mongodb-memory-server");
(async () => {
  const mongod = await MongoMemoryServer.create({ instance: { port: 27017 } });
  console.log("MEM_URI", mongod.getUri());
  // keep alive; child jest process connects to 127.0.0.1:27017
  setInterval(() => {}, 1 << 30);
})();
