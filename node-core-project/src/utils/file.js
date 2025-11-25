import { readFile, writeFile } from "fs/promises"; // ✅ dùng promises
import path from "path";
import { fileURLToPath } from "url";

const _filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

export async function readJsonFile(filePath) {
  console.log("Reading file from:", filePath);
  const fullPath = path.join(_dirname, filePath);
  const content = await readFile(fullPath, "utf-8"); // ✅ ok
  return JSON.parse(content);
}

export async function writeJSON(filePath, data) {
  const fullPath = path.join(_dirname, filePath);
  await writeFile(fullPath, JSON.stringify(data, null, 2), "utf-8"); // ✅ ok
  console.log("File written successfully");
}
