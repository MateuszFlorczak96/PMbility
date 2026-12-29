import { ArticlePractice } from "./ArticlePractice";
import routes from "@/data/routes.json";
import posts from "@/data/blog-posts.json";
import { AUTHOR,SITE_URL,jsonLd } from "@/lib/site";
export function PageContext({path,title,description,children}:{path:string;title:string;description:string;children:React.ReactNode}) {
 const route=routes.find(r=>r.path===path); const pl=path.startsWith('/pl');const locale=pl?'pl':'en';
 const list=posts[locale];const current=list.find(p=>p.href===path);
 const related=list.filter(p=>p.href!==path).map(p=>({p,score:(p.category===current?.category?10:0)+p.title.toLowerCase().split(/\W+/).filter(w=>w.length>3&&title.toLowerCase().includes(w)).length})).sort((a,b)=>b.score-a.score).slice(0,3);
 const url=SITE_URL+path+'/';
 const graph:Record<string,unknown>[]=[{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"PMbility",item:`${SITE_URL}/${locale}/`},...(path===`/${locale}`?[]:[{"@type":"ListItem",position:2,name:title,item:url}])]}];
 if(route?.kind==='article')graph.push({"@type":"BlogPosting",headline:title,description,url,mainEntityOfPage:url,inLanguage:locale,author:AUTHOR,publisher:{"@id":AUTHOR["@id"]},...(current&&'image' in current&&current.image?{image:SITE_URL+current.image}:{})});
 if(route?.kind==='profile')graph.push({"@type":"ProfilePage",url,mainEntity:AUTHOR});
 const references=/earned-value|\/evm$/.test(path)?[{name:'PMI: Earned value management systems',url:'https://www.pmi.org/learning/library/earned-value-management-systems-analysis-8026'}]:/ishikaw/.test(path)?[{name:'ASQ: Fishbone diagram',url:'https://asq.org/quality-resources/fishbone'}]:/pareto/.test(path)?[{name:'ASQ: Seven basic quality tools',url:'https://asq.org/quality-resources/seven-basic-quality-tools'}]:/5s-/.test(path)?[{name:'Lean Enterprise Institute: 5S',url:'https://www.lean.org/lexicon-terms/five-s/'}]:[];
 return <div id="page-content" tabIndex={-1}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@graph":graph})}} />{children}
 {route?.kind==='article'&&<ArticlePractice path={path} locale={locale} />}
 {references.length>0&&<aside className="article-support section"><h2>{pl?'Materiały organizacji branżowych':'Further reading from professional organizations'}</h2><ul>{references.map(r=><li key={r.url}><a href={r.url}>{r.name}</a></li>)}</ul></aside>}
 {route?.kind==='article'&&<aside className="article-support section">
  <p>{pl?'Autor: ':'Author: '}<a rel="author" href={`/${locale}/o-mnie/`}>Mateusz Florczak</a> · PMP</p>
  <h2>{pl?'Zastosuj wiedzę w praktyce':'Put this into practice'}</h2>
  <p>{pl?'Sprawdź narzędzia i uporządkuj własny projekt.':'Explore the tools and organize your own project.'}</p>
  <div className="resource-links"><a href={`/${locale}/kalkulatory/`}>{pl?'Uruchom kalkulator':'Open a calculator'}</a><a href={`/${locale}/materialy/`}>{pl?'Pobierz szablon':'Download a template'}</a></div>
  <h2>{pl?'Czytaj dalej':'Read next'}</h2><ul>{related.map(({p})=><li key={p.href}><a href={p.href}>{p.title}</a></li>)}</ul>
 </aside>}
 </div>;
}

