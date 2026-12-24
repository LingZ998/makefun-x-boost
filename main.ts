import { readFileSync } from "node:fs";
const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
console.log(`posts: ${data.posts.length}`);
for (const url of data.posts) console.log(url);
