import { file } from "bun";
import index from "./src/index.html";

let port = 8000;
Bun.serve({
  port,
  routes: {
    "/": index,
    "/manifest.json": file("./src/manifest.json"),
  },
});

console.log(`\nServer running at:`);
console.log(`  http://localhost:${port}`);


