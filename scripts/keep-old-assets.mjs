// 직전 배포의 파일을 하루 동안 함께 올린다. main 배포에서만 돈다.
// GitHub Pages 는 페이지를 10분 동안 저장해 두게 하므로, 옛 페이지를 가진 브라우저는 옛 이름의 스타일 파일을 찾는다.
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const site = process.argv[2] ?? "https://eunjung01230.github.io/my-portfolio/";
const out = path.resolve(process.argv[3] ?? "out");
const listFile = "_next/kept-assets.json";
const keepFor = 24 * 60 * 60 * 1000;
const assetPattern = /_next\/static\/[\w./~-]+\.\w+/g;

async function download(file) {
  // 방금 배포한 목록 대신 저장된 옛 목록을 받지 않게 주소를 매번 다르게 한다.
  const response = await fetch(new URL(`${file}?t=${Date.now()}`, site), {
    signal: AbortSignal.timeout(20_000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`${response.status} ${file}`);
  return Buffer.from(await response.arrayBuffer());
}

/** 지금 올라가 있는 파일과, 다음 배포로 밀려난 시각(아직 쓰이면 null) */
async function liveAssets(pages) {
  const list = await download(listFile);
  if (list) return JSON.parse(list);
  // 목록이 없는 첫 배포에서는 페이지에 적힌 파일을 모은다.
  const html = await Promise.all(pages.map(download));
  const files = html.flatMap((page) => page?.toString().match(assetPattern) ?? []);
  return Object.fromEntries(files.map((file) => [file, null]));
}

const built = (await readdir(out, { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile())
  .map((entry) =>
    path.relative(out, path.join(entry.parentPath, entry.name)).replaceAll("\\", "/"),
  );
const assets = Object.fromEntries(
  built.filter((file) => file.startsWith("_next/static/")).map((file) => [file, null]),
);

let kept = 0;
// 옛 파일을 못 받아도 새 배포는 막지 않는다.
try {
  const pages = built.filter((file) => file.endsWith(".html"));
  const now = Date.now();
  const old = Object.entries(await liveAssets(pages))
    .map(([file, replacedAt]) => [file, replacedAt ?? now])
    .filter(
      ([file, replacedAt]) =>
        !(file in assets) &&
        now - replacedAt < keepFor &&
        file.startsWith("_next/static/") &&
        !file.includes(".."),
    );
  await Promise.all(
    old.map(async ([file, replacedAt]) => {
      try {
        const body = await download(file);
        if (!body) return;
        const target = path.join(out, file);
        await mkdir(path.dirname(target), { recursive: true });
        await writeFile(target, body);
        assets[file] = replacedAt;
        kept += 1;
      } catch (error) {
        console.log(`::warning::옛 파일을 받지 못했습니다: ${file} (${error.message})`);
      }
    }),
  );
} catch (error) {
  console.log(`::warning::옛 파일 목록을 받지 못했습니다: ${error.message}`);
}

await writeFile(path.join(out, listFile), JSON.stringify(assets));
console.log(`옛 파일 ${kept}개를 함께 올립니다.`);
