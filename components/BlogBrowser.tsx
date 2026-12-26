"use client";
import { SiteImage } from "./SiteImage";


import { useMemo, useState } from "react";
import type { BlogPost } from "./BlogPage";

const POSTS_PER_PAGE = 6;
const MAX_SEARCH_RESULTS = 8;

const normalizeText = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/ł/g, "l")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const getTerms = (value: string) =>
  normalizeText(value)
    .split(" ")
    .filter((term) => term.length > 1);

const scorePost = (post: BlogPost, terms: string[]) => {
  const title = normalizeText(post.title);
  const category = normalizeText(post.category);
  const excerpt = normalizeText(post.excerpt);
  const href = normalizeText(post.href.replaceAll("-", " "));

  return terms.reduce((score, term) => {
    if (title.includes(term)) return score + 8;
    if (category.includes(term)) return score + 5;
    if (excerpt.includes(term)) return score + 3;
    if (href.includes(term)) return score + 2;
    return score;
  }, 0);
};

type BlogBrowserProps = {
  posts: BlogPost[];
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  searchLabel: string;
  searchPlaceholder: string;
  featuredLabel: string;
  locale: "pl" | "en";
  initialPage?: number;
};

export function BlogBrowser({
  posts,
  heroEyebrow,
  heroTitle,
  heroText,
  searchLabel,
  searchPlaceholder,
  featuredLabel,
  locale, initialPage = 1
}: BlogBrowserProps) {
  const [query, setQuery] = useState("");
  const page = Math.max(0, Math.min(Math.ceil(posts.length / POSTS_PER_PAGE) - 1, initialPage - 1));

  const terms = useMemo(() => getTerms(query), [query]);
  const pageCount = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const visiblePosts = posts.slice(page * POSTS_PER_PAGE, page * POSTS_PER_PAGE + POSTS_PER_PAGE);

  const matches = useMemo(() => {
    if (terms.length === 0) return [];

    return posts
      .map((post) => ({ post, score: scorePost(post, terms) }))
      .filter((result) => result.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_SEARCH_RESULTS)
      .map((result) => result.post);
  }, [posts, terms]);


  return (
    <>
      <section className="blog-hero">
        <div>
          <p className="eyebrow">{heroEyebrow}</p>
          <h1>{heroTitle}</h1>
          <p className="lead">{heroText}</p>
        </div>
        <div className="blog-search">
          <label htmlFor="blog-search">{searchLabel}</label>
          <input
            id="blog-search"
            type="search"
            placeholder={searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
          <div className="blog-search-results" aria-live="polite">
            {terms.length > 0 ? (
              matches.length > 0 ? (
                <>
                  <span>{locale === "pl" ? "Powiązane źródła" : "Related sources"}</span>
                  {matches.map((post) => (
                    <a href={post.href} key={post.href}>
                      <strong>{post.title}</strong>
                      <small>{post.category}</small>
                    </a>
                  ))}
                </>
              ) : (
                <p>{locale === "pl" ? "Brak powiązanych wpisów." : "No related posts found."}</p>
              )
            ) : (
              <p>{locale === "pl" ? "Wpisz słowo z tytułu lub tematu bloga." : "Type a word from a title or blog topic."}</p>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="blog-carousel-header">
          <div className="section-header">
            <h2>{featuredLabel}</h2>
          </div>
          <div className="blog-carousel-controls" aria-label={locale === "pl" ? "Przełączanie stron bloga" : "Blog page controls"}>
            <a href={page <= 1 ? `/${locale}/blog/` : `/${locale}/blog/?page=${page}`} aria-label={locale === "pl" ? "Poprzednia strona" : "Previous page"}>
              &lt;
            </a>
            <span>
              {page + 1} / {pageCount}
            </span>
            <a href={`/${locale}/blog/?page=${Math.min(pageCount,page + 2)}`} aria-label={locale === "pl" ? "Następna strona" : "Next page"}>
              &gt;
            </a>
          </div>
        </div>
        <nav className="blog-page-numbers" aria-label={locale === "pl" ? "Strony bloga" : "Blog pages"}>{Array.from({ length: pageCount }, (_, i) => <a key={i} href={i === 0 ? `/${locale}/blog/` : `/${locale}/blog/?page=${i+1}`} aria-current={i === page ? "page" : undefined}>{i+1}</a>)}</nav>
        <div className="blog-carousel" aria-live="polite">
          <div className="blog-grid">
            {visiblePosts.map((post) => (
              <article className="blog-card" key={post.title}>
                {post.image ? <SiteImage src={post.image} alt="" /> : <div className="blog-card-visual">{post.visualLabel}</div>}
                <div className="blog-card-body">
                  <span>{post.category}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <a href={post.href}>{post.readMore}</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
