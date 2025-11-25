import { writeJSON, readJsonFile } from "./file.js";

const queue = [];
let running = 0;
const CONCURRENCY = 3; // n jobs chạy cùng lúc

export function addJob(job) {
  queue.push({ ...job, retries: job.retries || 0 });
  processQueue();
}

// Xử lý queue
async function processQueue() {
  while (running < CONCURRENCY && queue.length > 0) {
    const job = queue.shift();
    running++;
    runJob(job)
      .catch((err) => console.error(`Job ${job.id} failed:`, err))
      .finally(() => {
        running--;
        processQueue(); // gọi tiếp khi có slot
      });
  }
}

async function runJob(job) {
  try {
    // delay nếu có
    if (job.delay) await new Promise((r) => setTimeout(r, job.delay));

    await job.run();

    console.log(`Job ${job.id} done.`);
    // optional: update DB status
    if (job.updateStatus) await job.updateStatus("done");
  } catch (err) {
    if (job.retries < (job.maxRetries || 0)) {
      console.log(`Retry job ${job.id} (${job.retries + 1})`);
      job.retries++;
      queue.push(job);
    } else {
      console.error(`Job ${job.id} failed after max retries.`);
      if (job.updateStatus) await job.updateStatus("failed");
    }
  }
}
