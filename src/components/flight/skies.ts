type Sky = {
  sky: string;
  /** 하늘 위 글자 */
  ink: string;
  /** 글자색으로 칠한 버튼 위의 글자 */
  onInk: string;
  wave: string;
  sea: string;
  sun: string;
};

const sky = (
  sky: string,
  ink: string,
  onInk: string,
  wave: string,
  sea: string,
  sun: string,
): Sky => ({ sky, ink, onInk, wave, sea, sun });

// 멈추는 곳마다 시간대가 다르다: 출발, 차곡, 놀이방, 노스포, 컵픽, 탄천런
export const skies: Record<"light" | "dark", Sky[]> = {
  light: [
    sky("#bcdcff", "#111d35", "#ffffff", "#5e95ea", "#2459dd", "#fff3c4"),
    sky("#2459dd", "#ffffff", "#1a3f9f", "#1b46b4", "#142f7c", "#7fa9ff"),
    sky("#ffd0a6", "#3a1d10", "#ffffff", "#e08a62", "#96452f", "#ff8a5c"),
    sky("#111d35", "#f3efe8", "#111d35", "#1b2f5c", "#0a1226", "#f3e6c4"),
    sky("#dcd5ff", "#251d4d", "#ffffff", "#8f82dc", "#4d40a0", "#ffffff"),
    sky("#bfe6f7", "#0f2f46", "#ffffff", "#3e9cc4", "#11638a", "#ffdc68"),
  ],
  dark: [
    sky("#12264d", "#eef4ff", "#12264d", "#1b3f86", "#0d1f49", "#f3e6c4"),
    sky("#16367f", "#ffffff", "#16367f", "#112a66", "#0b1b45", "#7fa9ff"),
    sky("#5b2f22", "#fff0e4", "#5b2f22", "#7d3b28", "#3a1a12", "#ff9d6e"),
    sky("#0b1221", "#f3efe8", "#0b1221", "#152448", "#070c18", "#f3e6c4"),
    sky("#2d2659", "#f0edff", "#2d2659", "#473b8a", "#1b163b", "#dcd5ff"),
    sky("#123a4e", "#e8f8ff", "#123a4e", "#1b617f", "#0a2534", "#ffdc68"),
  ],
};
