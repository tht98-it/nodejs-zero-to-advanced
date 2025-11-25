import { readJsonFile, writeJSON } from "../utils/file.js";
import { addJob } from "../utils/queue.js";

const DB_FILE = "./db/tasks.json";

export async function getTasks(req, res) {
  const tasks = await readJsonFile(DB_FILE);
  res.json(tasks);
}

export async function createTask(req, res) {
  const tasks = await readJsonFile(DB_FILE);
  const newTask = {
    id: Date.now(),
    name: req.body.name,
    status: "pending",
  };
  tasks.push(newTask);
  await writeJSON(DB_FILE, tasks);

  const updateStatus = async (status) => {
    const db = await readJsonFile(DB_FILE);
    const index = db.findIndex((t) => t.id === newTask.id);
    if (index !== -1) {
      db[index].status = status;
      await writeJSON(DB_FILE, db);
    }
  };

  // add job to queue
  addJob({
    id: newTask.id,
    delay: req.body.delay || 0, // optional delay in ms
    maxRetries: 2, // max retry
    run: async () => {
      console.log(`Processing task ${newTask.name}`);
      // simulate async work (may fail randomly)
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          Math.random() > 0.7 ? reject(new Error("Random fail")) : resolve();
        }, 2000);
      });
      console.log(`Task ${newTask.name} finished`);
    },
    updateStatus,
  });

  res.status(201).json(newTask);
}
