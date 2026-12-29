import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");
const data = JSON.parse(readFileSync(postsPath, "utf8")) as { posts: string[] };

if (!Array.isArray(data.posts) || data.posts.length === 0 || data.posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 post URLs");
}

for (const post of data.posts) {
  const url = new URL(post);
  if (url.hostname !== "x.com" || !url.pathname.includes("/status/")) {
    throw new Error(`Not an X post URL: ${post}`);
  }
}

const outputDir = existsSync("/output") ? "/output" : join(here, "output");
mkdirSync(outputDir, { recursive: true });
copyFileSync(postsPath, join(outputDir, "POSTS.json"));

console.log(`Wrote ${data.posts.length} post URLs to ${join(outputDir, "POSTS.json")}`);
