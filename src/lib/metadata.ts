import type { Metadata, ResolvingMetadata } from "next";

export const siteUrl = "https://eunjung01230.github.io/my-portfolio/";

/** 페이지별 제목·설명을 공유 정보에도 쓴다. 공유 정보는 통째로 바뀌므로 나머지는 layout.tsx 의 값을 이어받는다. */
export async function pageMetadata(
  {
    title,
    description,
    shareImage,
  }: {
    title: string;
    description: string;
    /** public/ 의 1200×630 그림. 없으면 공통 그림(og.jpg)을 쓴다. */
    shareImage?: { url: string; alt: string };
  },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const site = (await parent).openGraph;
  return {
    title,
    description,
    alternates: { canonical: "./" },
    openGraph: {
      title: `${title} · ${site?.siteName}`,
      description,
      siteName: site?.siteName,
      type: "website",
      locale: site?.locale,
      images: shareImage
        ? [{ ...shareImage, width: 1200, height: 630 }]
        : site?.images,
    },
  };
}
