import type { Metadata } from "next";
import { Link } from "@/navigation";
import { blogPosts } from "@/data/blog-posts";
import styles from "./blog.module.css";

export const metadata: Metadata = {
  title: "Car Care & Buying Guides | Suzuki Fatehjang Motors",
  description: "Practical car buying, maintenance and driving guides from Suzuki Fatehjang Motors in Pakistan.",
  alternates: { canonical: "https://www.suzukifatehjang.com/en/blog" },
};

export default function BlogPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>SUZUKI FATEHJANG MOTORS · KNOWLEDGE HUB</p>
          <h1>Car Care, Buying Guides & Driving Tips</h1>
          <p className={styles.heroText}>Straightforward information to help you make informed decisions, care for your vehicle and enjoy every journey.</p>
        </div>
      </section>
      <section className={styles.container}>
        <div className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>LATEST ARTICLES</p><h2>Helpful reads for every car owner</h2></div>
          <span>{blogPosts.length} articles</span>
        </div>
        <div className={styles.grid}>
          {blogPosts.map((post, index) => (
            <article className={styles.card} key={post.slug}>
              <div className={styles.cardTop}><span>{post.category}</span><span>{String(index + 1).padStart(2, "0")}</span></div>
              <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
              <p>{post.description}</p>
              <div className={styles.cardBottom}><small>{post.readTime}</small><Link href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>Read article <span aria-hidden="true">→</span></Link></div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
