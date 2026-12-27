// 블로그의 프로젝트 글 목록을 받아 src/data/blog-posts.json 에 저장한다. npm run build 앞에 자동으로 돈다.
// 받지 못하면 마지막으로 저장한 목록을 그대로 쓴다. 블로그 문제로 배포가 멈추지 않게 한다.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const url =
  process.env.BLOG_FEED ?? "https://eunjung01230.github.io/my-blog/portfolio.json";
const target = path.resolve(import.meta.dirname, "../src/data/blog-posts.json");

try {
  const response = await fetch(url, { signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`응답 ${response.status}`);
  const posts = await response.json();
  const valid =
    Array.isArray(posts) &&
    posts.length > 0 &&
    posts.every(
      (post) =>
        post.project && post.title && post.date && /^https:\/\//.test(post.url),
    );
  if (!valid) throw new Error("목록 형식이 다릅니다");

  const next = `${JSON.stringify(posts, null, 2)}\n`;
  const before = await readFile(target, "utf8").catch(() => "");
  if (before !== next) await writeFile(target, next);
  console.log(`블로그 글: ${posts.length}편${before === next ? "" : " (목록이 바뀜)"}`);
} catch (error) {
  console.warn(`블로그 목록을 받지 못해 저장된 목록을 씁니다: ${error.message}`);
}
