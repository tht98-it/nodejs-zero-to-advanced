import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./controllers/products.controller.js";

async function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk.toString()));
    req.on("end", () => resolve(JSON.parse(body || "{}")));
    req.on("error", reject);
  });
}

export async function router(req, res) {
  const urlParts = req.url.split("/").filter(Boolean); // bỏ dấu /
  const method = req.method;

  // home
  if (urlParts.length === 0) {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ message: "Welcome to Node.js Core!" }));
  }

  // /products
  if (urlParts[0] === "products") {
    const id = urlParts[1];

    if (method === "GET" && !id) return getProducts(req, res);
    if (method === "POST" && !id) {
      const body = await parseBody(req);
      return createProduct(req, res, body);
    }
    if (method === "PUT" && id) {
      const body = await parseBody(req);
      return updateProduct(req, res, id, body);
    }
    if (method === "DELETE" && id) return deleteProduct(req, res, id);
  }

  // default 404
  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Not found");
}
