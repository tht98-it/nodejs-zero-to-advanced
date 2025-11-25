import { readJsonFile, writeJSON } from "../utils/file.js";
import { addJob } from "../utils/queue.js";

const DB_FILE = "../db/tasks.json";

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

  // add to queue
  addJob({
    id: newTask.id,
    run: async () => {
      // simulate async work
      await new Promise((r) => setTimeout(r, 2000));
      newTask.status = "done";
      await writeJSON(DB_FILE, tasks);
    },
  });

  res.status(201).json(newTask);
}
