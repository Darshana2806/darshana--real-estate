import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import BlogCard from "@/components/blog/BlogCard";
import { demoBlogPosts } from "@/data/blog";
import sectionStyles from "@/styles/innerPageSection.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Blog",
  description: "Market updates, buying and selling guides, and video walkthroughs.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = [...demoBlogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <>
      <PageHero eyebrow="Blog" heading="Guides, market updates, and video walkthroughs.">
        Articles and videos on buying, selling, and the local market.
      </PageHero>
      <section className={sectionStyles.section}>
        <div className="container">
          <div className={styles.grid}>
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
