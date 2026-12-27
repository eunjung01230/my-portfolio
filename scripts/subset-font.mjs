// 화면에 쓰인 글자만 담은 Pretendard 를 만든다. npm run dev / build 앞에 자동으로 돈다.
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import subsetFont from "subset-font";

const root = path.resolve(import.meta.dirname, "..");
const source = path.join(
  root,
  "node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
);
const target = path.join(root, "src/fonts/pretendard-subset.woff2");

const files = await readdir(path.join(root, "src"), { recursive: true });
const texts = await Promise.all(
  files
    .filter((file) => /\.(tsx?|css|json)$/.test(file))
    .map((file) => readFile(path.join(root, "src", file), "utf8")),
);
const ascii = String.fromCharCode(...Array.from({ length: 95 }, (_, i) => i + 32));
const letters = [...new Set(ascii + "\u00a0\u2060" + texts.join(""))].join("");

const font = await subsetFont(await readFile(source), letters, {
  targetFormat: "woff2",
});
await mkdir(path.dirname(target), { recursive: true });
await writeFile(target, font);
console.log(`글꼴: ${letters.length}자, ${Math.round(font.length / 1024)}KB`);
