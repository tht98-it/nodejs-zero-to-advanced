import http from "http";
import { router } from "./router.js";
import { log } from "./utils/logger.js";
import { PORT } from "./config/loadEnv.js";

const server = http.createServer((req, res) => {
  log(`${req.method} ${req.url}`);
  router(req, res);
});

server.listen(PORT, () => {
  log(`Server running at http://localhost:${PORT}`);
});
