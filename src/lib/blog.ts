import posts from "@/data/blog-posts.json";

/** 블로그에 올린 프로젝트 글. 목록은 scripts/sync-blog.mjs 가 채운다. */
export const blogPosts = (slug: string) =>
  posts.filter((post) => post.project === slug);
