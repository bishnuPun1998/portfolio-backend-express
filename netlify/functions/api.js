const serverless = require("serverless-http");
const app = require("../../app");
const connectDB = require("../../src/config/db");

const server = serverless(app, { binary: ["image/*", "application/pdf", "multipart/*"] });

// reuse one connection across warm invocations
let dbPromise;

module.exports.handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;
  if (!dbPromise) {
    dbPromise = connectDB().catch((error) => {
      dbPromise = undefined; // retry on the next request
      throw error;
    });
  }
  await dbPromise;
  return server(event, context);
};