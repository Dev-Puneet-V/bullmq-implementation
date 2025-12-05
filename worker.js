const { Worker } = require("bullmq");

new Worker(
  "blast-queue",
  async (job) => {
    console.log("Processing user:", job.data.id);
    // yahan tera DB push, email, notification jo bhi karna
  },
  {
    concurrency: 200,
    connection: { host: "127.0.0.1", port: 6379 },
  }
);
