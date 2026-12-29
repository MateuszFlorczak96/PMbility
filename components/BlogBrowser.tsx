"use client";
import { useMemo, useState } from "react";
import { SiteImage } from "./SiteImage";
import type { BlogPost } from "./BlogPage";
import { filterPosts, topics } from "@/lib/blog-search";
const POSTS_PER_PAGE = 6;
type Props = {posts: BlogPost[];heroEyebrow: string;heroTitle: string;heroText: string;searchLabel: string;searchPlaceholder: string;featuredLabel: string;locale: 'pl'|'en';initialPage?: number};
export function BlogBrowser({posts,heroEyebrow,heroTitle,heroText,searchLabel,searchPlaceholder,featuredLabel,locale,initialPage=1}: Props) {
 const pl=locale==='pl'; const [query,setQuery]=useState('');const [topic,setTopic]=useState('all');
 const active=query.trim().length>0||topic!=='all';
 const pageCount=Math.max(1,Math.ceil(posts.length/POSTS_PER_PAGE));const page=Math.max(0,Math.min(pageCount-1,initialPage-1));
 const matches=useMemo(()=>filterPosts(posts,query,topic),[posts,query,topic]);
 const visible=active?matches:posts.slice(page*POSTS_PER_PAGE,page*POSTS_PER_PAGE+POSTS_PER_PAGE);
 const pageHref=(number:number)=>number===1?`/${locale}/blog/`:`/${locale}/blog/?page=${number}`;
 return <>
  <section className="blog-hero"><div><p className="eyebrow">{heroEyebrow}</p><h1>{heroTitle}</h1><p className="lead">{heroText}</p></div>
   <div className="blog-search"><label htmlFor="blog-search">{searchLabel}</label><input id="blog-search" type="search" placeholder={searchPlaceholder} value={query} onChange={event=>setQuery(event.target.value)} autoComplete="off" aria-controls="blog-results"/><p>{pl?'Szukaj po metodzie, problemie lub wybierz obszar pracy.':'Search by method, problem or area of work.'}</p></div>
  </section>
  <section className="section" aria-labelledby="blog-results-title">
   <div className="topic-filters" aria-label={pl?'Obszar pracy':'Area of work'}>{[{id:'all',pl:'Wszystkie',en:'All'},...topics].map(item=><button type="button" className="filter-chip" key={item.id} aria-pressed={topic===item.id} onClick={()=>setTopic(item.id)}>{item[locale]}</button>)}</div>
   <div className="blog-carousel-header"><h2 id="blog-results-title">{active?(pl?'Wyniki wyszukiwania':'Search results'):featuredLabel}</h2>
    {active?<button type="button" className="secondary-action" onClick={()=>{setQuery('');setTopic('all');}}>{pl?'Wyczyść filtry':'Clear filters'}</button>:<div className="blog-carousel-controls" aria-label={pl?'Przełączanie stron bloga':'Blog page controls'}>{page>0?<a href={pageHref(page)} aria-label={pl?'Poprzednia strona':'Previous page'}>←</a>:<span aria-hidden="true">←</span>}<span>{page+1} / {pageCount}</span>{page<pageCount-1?<a href={pageHref(page+2)} aria-label={pl?'Następna strona':'Next page'}>→</a>:<span aria-hidden="true">→</span>}</div>}
   </div>
   {active?<p role="status">{pl?'Liczba znalezionych poradników':'Guides found'}: {matches.length}</p>:<nav className="blog-page-numbers" aria-label={pl?'Strony bloga':'Blog pages'}>{Array.from({length:pageCount},(_,i)=><a key={i} href={pageHref(i+1)} aria-current={i===page?'page':undefined}>{i+1}</a>)}</nav>}
   <div id="blog-results" className="blog-grid">{visible.map(post=><article className="blog-card" key={post.href}>{post.image?<SiteImage src={post.image} alt=""/>:<div className="blog-card-visual">{post.visualLabel}</div>}<div className="blog-card-body"><span>{post.category}</span><h3><a href={post.href}>{post.title}</a></h3><p>{post.excerpt}</p><a href={post.href}>{post.readMore}</a></div></article>)}</div>
   {active&&!visible.length&&<div className="empty-state"><h3>{pl?'Nie znaleźliśmy takiego poradnika':'No matching guides'}</h3><p>{pl?'Spróbuj krótszego hasła albo innego obszaru. Narzędzia i szablony znajdziesz także w warsztacie PM-a.':'Try a shorter query or another area. You can also explore the PM toolkit.'}</p><a href={`/${locale}/materialy/`}>{pl?'Przejdź do szablonów':'Explore templates'}</a></div>}
  </section>
 </>;
}
