// out/slides/<이름>/ 장표를 크롬으로 인쇄해 out/pdf/<이름>.pdf 를 만든다. npm run build 뒤에 자동으로 돈다.
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { zip } from "./zip.mjs";

const out = path.resolve(import.meta.dirname, "../out");
const basePath = "/my-portfolio/";
const chrome = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
].find((file) => file && existsSync(file));
if (!chrome) throw new Error("크롬을 찾지 못했습니다. CHROME_PATH 에 실행 파일 위치를 적어 주세요.");

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
};
const server = createServer(async (request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  let file = path.join(out, decodeURIComponent(pathname).replace(basePath, "/"));
  if (pathname.endsWith("/")) file = path.join(file, "index.html");
  try {
    const body = await readFile(file);
    response.writeHead(200, { "Content-Type": types[path.extname(file)] ?? "" }).end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));

async function print(name) {
  const target = path.join(out, "pdf", `${name}.pdf`);
  // 크롬을 동시에 여러 개 띄우려면 사용자 폴더가 서로 달라야 한다.
  const userData = await mkdtemp(path.join(tmpdir(), "portfolio-pdf-"));
  try {
    await promisify(execFile)(
      chrome,
      [
        "--headless",
        "--disable-gpu",
        "--no-first-run",
        `--user-data-dir=${userData}`,
        "--no-pdf-header-footer",
        "--virtual-time-budget=10000",
        `--print-to-pdf=${target}`,
        `http://127.0.0.1:${server.address().port}${basePath}slides/${name}/`,
      ],
      { timeout: 120_000 },
    );
  } finally {
    await rm(userData, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
  }
  // 글이 한 장을 넘치면 쪽이 늘어난다. 깨진 PDF 를 배포하지 않게 멈춘다.
  const html = await readFile(path.join(out, "slides", name, "index.html"), "utf8");
  const slides = html.match(/<section[^>]* data-slide=/g)?.length ?? 0;
  const pdf = await readFile(target);
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;
  if (slides === 0 || pages !== slides) {
    throw new Error(`${name}.pdf: 장표 ${slides}장이 ${pages}쪽이 됐습니다. 넘친 장표의 글을 줄여 주세요.`);
  }
  console.log(`PDF: ${name}.pdf ${pages}쪽, ${Math.round(pdf.length / 1024)}KB`);
}

/** 모든 PDF 를 out/pdf/all.zip 으로 묶는다. 파일 이름은 노트 화면에서 하나씩 받을 때와 같다. */
async function bundle(names) {
  const html = await readFile(path.join(out, "note", "index.html"), "utf8");
  const files = await Promise.all(
    names.toSorted().map(async (name) => {
      const link = html.match(new RegExp(`/pdf/${name}\\.pdf" download="([^"]+)"`));
      if (!link) throw new Error(`노트 화면에 ${name}.pdf 를 받는 링크가 없습니다.`);
      return { name: link[1], data: await readFile(path.join(out, "pdf", `${name}.pdf`)) };
    }),
  );
  const body = zip(files);
  await writeFile(path.join(out, "pdf", "all.zip"), body);
  console.log(`ZIP: all.zip PDF ${files.length}개, ${Math.round(body.length / 1024)}KB`);
}

try {
  await mkdir(path.join(out, "pdf"), { recursive: true });
  const entries = await readdir(path.join(out, "slides"), { withFileTypes: true });
  const names = entries.filter((entry) => entry.isDirectory()).map(({ name }) => name);
  const all = [...names];
  const failed = [];
  // 크롬을 한꺼번에 띄우면 컴퓨터가 버거우므로 네 개씩 돌린다.
  async function work() {
    for (let name = names.shift(); name; name = names.shift()) {
      await print(name).catch((error) => failed.push(error.message));
    }
  }
  await Promise.all([work(), work(), work(), work()]);
  if (failed.length > 0) throw new Error(failed.join("\n"));
  await bundle(all);
} finally {
  server.closeAllConnections();
  server.close();
}
