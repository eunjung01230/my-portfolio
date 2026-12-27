import { blogPosts } from "@/lib/blog";
import styles from "./BlogPosts.module.css";

/** 이 프로젝트로 쓴 블로그 글 전체. 접어 두고 누르면 펼친다. */
export default function BlogPosts({
  slug,
  name,
}: {
  slug: string;
  name: string;
}) {
  const posts = blogPosts(slug);
  if (posts.length === 0) return null;

  return (
    <details className={styles.posts}>
      <summary>
        <span className="sr-only">{name} </span>블로그 글 {posts.length}편
      </summary>
      <ul>
        {posts.map((post) => (
          <li key={post.url}>
            <a href={post.url}>{post.title}</a>
            <time dateTime={post.date.replaceAll(".", "-")}>{post.date}</time>
          </li>
        ))}
      </ul>
    </details>
  );
}
