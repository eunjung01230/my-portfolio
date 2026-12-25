import type { NextConfig } from "next";

// GitHub Pages(https://eunjung01230.github.io/my-portfolio/)에 정적 파일로 올린다.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/my-portfolio",
  trailingSlash: true,
  // 정적 배포에는 이미지 최적화 서버가 없다.
  images: { unoptimized: true },
};

export default nextConfig;
