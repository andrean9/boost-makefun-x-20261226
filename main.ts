import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8")) as { posts: string[] };
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) throw new Error("POSTS.json must list 1-4 posts");
for (const url of data.posts) {
  if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(url)) throw new Error(`Bad X URL: ${url}`);
}
if (new Set(data.posts).size !== data.posts.length) throw new Error("Duplicate posts");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "POSTS.json"), JSON.stringify(data, null, 2) + "\n");
} catch {
  mkdirSync("./output", { recursive: true });
  writeFileSync("./output/POSTS.json", JSON.stringify(data, null, 2) + "\n");
}
console.log(`wrote POSTS.json (${data.posts.length} posts)`);
