import { readJsonFile, writeJSON } from "../utils/file.js";

const DB_FILE = "../db/products.json";

export async function getProducts(req, res) {
  try {
    const data = await readJsonFile(DB_FILE);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  } catch (err) {
    console.error(err);
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Internal Server Error" }));
  }
}

export async function createProduct(req, res, body) {
  const data = await readJsonFile(DB_FILE);
  const newItem = { id: Date.now(), ...body };
  data.push(newItem);
  await writeJSON(DB_FILE, data);
  res.writeHead(201, { "Content-Type": "application/json" });
  res.end(JSON.stringify(newItem));
}

export async function updateProduct(req, res, id, body) {
  const data = await readJsonFile(DB_FILE);
  const index = data.findIndex((p) => p.id === Number(id));
  if (index === -1) {
    res.writeHead(404, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ message: "Not found" }));
  }
  data[index] = { ...data[index], ...body };
  await writeJSON(DB_FILE, data);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data[index]));
}

export async function deleteProduct(req, res, id) {
  const data = await readJsonFile(DB_FILE);
  const newData = data.filter((p) => p.id !== Number(id));
  await writeJSON(DB_FILE, newData);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Deleted" }));
}
