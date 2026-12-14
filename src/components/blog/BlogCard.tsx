import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/data/blog/types";
import styles from "./BlogCard.module.css";

export default function BlogCard({ post }: { post: BlogPost }) {
  const hasVideo = post.blocks.some((block) => block.type === "video");

  return (
    <Link href={`/blog/${post.slug}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <span className={styles.category}>{hasVideo ? `${post.category} · Video` : post.category}</span>
        {post.isDemo && (
          <span className={`${styles.demoTag} demoBadge`} aria-label="Demo post">
            Demo
          </span>
        )}
        <Image
          src={post.coverImage}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className={styles.body}>
        <p className={styles.title}>{post.title}</p>
        <p className={styles.excerpt}>{post.excerpt}</p>
        <p className={styles.meta}>
          {new Date(post.publishedAt).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}{" "}
          · {post.readTimeMinutes} min read
        </p>
      </div>
    </Link>
  );
}
