export function trackEvent(name:string,params:Record<string,string>={}) {
 if(typeof window==='undefined'||!['pmbility.com','www.pmbility.com'].includes(location.hostname))return;
 try{if(localStorage.getItem('pmbility.analytics-consent.v1')!=='granted')return;}catch{return;}
 const analytics=window as Window&{gtag?:(...args:unknown[])=>void};analytics.gtag?.('event',name,params);
}
