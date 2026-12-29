type Link={label:string;href:string};
type Props={locale:'pl'|'en';brandLine:string;links:Link[];otherLocale:Link};
export function SiteNavigation({locale,brandLine,links,otherLocale}:Props){
 const pl=locale==='pl';
 const order=['kalkulatory','materialy','blog','portfolio','o-mnie','kontakt'];
 const ordered=order.flatMap(path=>{if(path==='materialy')return [{label:pl?'Szablony':'Templates',href:`/${locale}/materialy/`}];const link=links.find(item=>item.href.replace(/\/$/,'')===`/${locale}/${path}`);return link?[{...link,label:path==='blog'?(pl?'Poradniki':'Guides'):link.label}]:[];});
 const items=ordered.map(item=><a href={item.href} key={item.href}>{item.label}</a>);
 return <nav className="nav" aria-label={pl?'Nawigacja główna':'Primary navigation'}><div className="nav-inner">
  <a className="brand" href={`/${locale}/`}>PMbility<span>{brandLine}</span></a>
  <div className="nav-links desktop-links">{items}</div>
  <div className="lang-switch" aria-label={pl?'Język':'Language'}><span className="active">{locale.toUpperCase()}</span><span>/</span><a href={otherLocale.href} lang={pl?'en':'pl'}>{otherLocale.label}</a></div>
  <details className="mobile-menu"><summary>{pl?'Menu strony':'Site menu'}</summary><div className="nav-links">{items}</div></details>
 </div></nav>;
}

