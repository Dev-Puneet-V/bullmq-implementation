import { Queue } from "bullmq";

export const jobQueue = new Queue("blast-queue", {
  connection: { host: "127.0.0.1", port: 6379 },
});
