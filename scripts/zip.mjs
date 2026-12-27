// 파일 여러 개를 압축하지 않고 ZIP 하나로 묶는다. PDF 는 이미 압축돼 있어 다시 줄지 않는다.
import { crc32 } from "node:zlib";

const utf8Names = 0x0800;
const date = 0x21; // 1980-01-01. 내용이 같으면 결과도 같게 시각을 고정한다.

export function zip(files) {
  const parts = [];
  const list = [];
  let offset = 0;
  for (const { name, data } of files) {
    const title = Buffer.from(name, "utf8");
    // 두 머리글이 함께 쓰는 26바이트
    const common = Buffer.alloc(26);
    common.writeUInt16LE(20, 0);
    common.writeUInt16LE(utf8Names, 2);
    common.writeUInt16LE(date, 8);
    common.writeUInt32LE(crc32(data), 10);
    common.writeUInt32LE(data.length, 14);
    common.writeUInt32LE(data.length, 18);
    common.writeUInt16LE(title.length, 22);

    const entry = Buffer.alloc(46);
    entry.write("PK\x01\x02", "latin1");
    entry.writeUInt16LE(20, 4);
    common.copy(entry, 6);
    entry.writeUInt32LE(offset, 42);
    list.push(entry, title);

    parts.push(Buffer.from("PK\x03\x04", "latin1"), common, title, data);
    offset += 4 + common.length + title.length + data.length;
  }
  const directory = Buffer.concat(list);
  const end = Buffer.alloc(22);
  end.write("PK\x05\x06", "latin1");
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, directory, end]);
}
