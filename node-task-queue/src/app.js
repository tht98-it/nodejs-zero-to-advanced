import express from "express";
import router from "./routes/task.routes.js";

const app = express();
app.use(express.json());
app.use("/tasks", router);

app.use((req, res) => {
  res.status(404).json({ message: "Not Found" });
});

export default app;
