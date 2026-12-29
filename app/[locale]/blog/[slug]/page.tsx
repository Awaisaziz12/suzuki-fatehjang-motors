import type { Metadata } from "next";
import { Link } from "@/navigation";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost } from "@/data/blog-posts";
import styles from "../blog.module.css";

type Props = { params: { locale: string; slug: string } };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPost(params.slug);
  if (!post) return { title: "Article not found | Suzuki Fatehjang Motors" };
  return {
    title: `${post.title} | Suzuki Fatehjang Motors`,
    description: post.description,
    alternates: { canonical: `https://www.suzukifatehjang.com/en/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.description, type: "article", siteName: "Suzuki Fatehjang Motors" },
  };
}

export default function BlogArticlePage({ params }: Props) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  return (
    <main className={styles.page}>
      <article className={styles.article}>
        <Link href="/blog" className={styles.backLink}>← All articles</Link>
        <header className={styles.articleHeader}>
          <span className={styles.category}>{post.category}</span>
          <h1>{post.title}</h1>
          <p className={styles.articleIntro}>{post.intro}</p>
          <div className={styles.articleMeta}><span>Suzuki Fatehjang Motors</span><span>{post.readTime}</span><span>Updated December 2026</span></div>
        </header>
        <div className={styles.articleBody}>
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
        </div>
        <aside className={styles.contactCta}>
          <h2>Need help with your next Suzuki?</h2>
          <p>Speak with the Suzuki Fatehjang Motors team about vehicle information, booking and after-sales support.</p>
          <Link href="/contact">Contact our team <span aria-hidden="true">→</span></Link>
        </aside>
        <div className={styles.moreArticles}>
          <h2>Explore more guides</h2>
          <div>{blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3).map((item) => <Link href={`/blog/${item.slug}`} key={item.slug}>{item.title} <span aria-hidden="true">→</span></Link>)}</div>
        </div>
      </article>
    </main>
  );
}
