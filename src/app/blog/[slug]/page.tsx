import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { demoBlogPosts } from "@/data/blog";
import BlogCard from "@/components/blog/BlogCard";
import BlogContent from "@/components/blog/BlogContent";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildBlogPostBreadcrumb } from "@/lib/seo/structuredData";
import styles from "./page.module.css";

export const instant = false;

function getPostBySlug(slug: string) {
  return demoBlogPosts.find((post) => post.slug === slug) ?? null;
}

export function generateStaticParams() {
  return demoBlogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = demoBlogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={buildBlogPostSchema(post)} />
      <JsonLd data={buildBlogPostBreadcrumb(post)} />
      <div className={styles.gallery}>
        {post.isDemo && (
          <span className={`${styles.demoTag} demoBadge`}>Demo Post</span>
        )}
        <Image src={post.coverImage} alt="" fill priority sizes="100vw" style={{ objectFit: "cover" }} />
      </div>

      <section className={styles.body}>
        <div className="container">
          <span className={styles.categoryBadge}>{post.category}</span>
          <h1 className={styles.title}>{post.title}</h1>
          <p className={styles.meta}>
            By {post.author} ·{" "}
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}{" "}
            · {post.readTimeMinutes} min read
          </p>

          <p className={styles.excerpt}>{post.excerpt}</p>

          <BlogContent blocks={post.blocks} />

          <div className={styles.ctaRow}>
            <Button href="/contact" variant="primary">
              Have a Question? Get in Touch
            </Button>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className={styles.relatedSection}>
          <div className="container">
            <h2 className={styles.relatedHeading}>More from the Blog</h2>
            <div className={styles.relatedGrid}>
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
