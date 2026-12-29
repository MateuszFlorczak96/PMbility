import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
const origin=process.env.PMBILITY_TEST_ORIGIN||'http://127.0.0.1:3000';
const routes=JSON.parse(fs.readFileSync(new URL('../data/routes.json',import.meta.url),'utf8'));
const posts=JSON.parse(fs.readFileSync(new URL('../data/blog-posts.json',import.meta.url),'utf8'));
const redirects=JSON.parse(fs.readFileSync(new URL('../data/redirects.json',import.meta.url),'utf8'));
for(let attempt=0;;attempt++){try{await fetch(origin+'/robots.txt');break;}catch(error){if(attempt===40)throw error;await new Promise(r=>setTimeout(r,500));}}
const get=path=>fetch(origin+path,{redirect:'manual',signal:AbortSignal.timeout(20000)});
function attr(tag,name){return tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];}
function links(html,rel){return [...html.matchAll(/<link\b[^>]*>/g)].map(m=>m[0]).filter(tag=>attr(tag,'rel')===rel);}
let checked=0;const queue=[...routes];
await Promise.all(Array.from({length:6},async()=>{while(queue.length){const route=queue.shift(),url=route.path+'/';const response=await get(url);assert.equal(response.status,200,url);const html=await response.text();assert.match(html,new RegExp(`<html[^>]+lang="${route.locale}"`),url);assert.equal(attr(links(html,'canonical')[0]||'','href'),'https://pmbility.com'+url,url);const alternates=links(html,'alternate');for(const lang of ['pl','en'])assert.ok(alternates.some(t=>attr(t,'hrefLang')===lang||attr(t,'hreflang')===lang),url+' '+lang);assert.ok(html.includes('application/ld+json'),url);assert.equal((html.match(/<h1\b/g)||[]).length,1,url);checked++;}}));
for(const lang of ['pl','en'])for(let page=1;page<=Math.ceil(posts[lang].length/6);page++){const path=`/${lang}/blog/${page>1?'?page='+page:''}`,response=await get(path),html=await response.text();assert.equal(response.status,200,path);assert.equal(attr(links(html,'canonical')[0]||'','href'),'https://pmbility.com'+path,path);for(const post of posts[lang].slice((page-1)*6,page*6))assert.ok(html.includes(`href="${post.href}"`),path+' '+post.href);}
for(const path of ['/this-page-does-not-exist/','/pl/this-page-does-not-exist/','/en/this-page-does-not-exist/'])assert.equal((await get(path)).status,404,path);
for(const value of ['0','999','hello','1&page=2']){const path='/pl/blog/?page='+value,response=await get(path),html=await response.text();assert.ok(response.status===404||html.includes('noindex'),path);}
const sitemap=await get('/sitemap.xml');assert.equal(sitemap.status,200);const xml=await sitemap.text();assert.equal((xml.match(/<loc>/g)||[]).length,routes.length+Object.values(posts).reduce((sum,list)=>sum+Math.ceil(list.length/6)-1,0));
const robots=await get('/robots.txt');assert.equal(robots.status,200);assert.ok((await robots.text()).includes('https://pmbility.com/sitemap.xml'));
for(const redirect of redirects){let url=redirect.source;let reached=false;for(let hop=0;hop<5;hop++){const response=await get(url);if(response.status===200){assert.equal(new URL(url,origin).pathname,redirect.destination+'/');reached=true;break;}assert.ok([301,302,307,308].includes(response.status),`${redirect.source}: HTTP ${response.status} at ${url}`);const location=response.headers.get('location');assert.ok(location);url=new URL(location,origin).pathname;}assert.ok(reached,redirect.source+' redirect loop');}
for(const path of ['/','/pl/','/en/blog/?page=2','/robots.txt','/sitemap.xml','/icon.svg','/images/home/hero-mobile.webp']){const www=await new Promise((resolve,reject)=>{const request=http.request(new URL(path,origin),{headers:{host:'www.pmbility.com'}},response=>{response.resume();resolve({status:response.statusCode,location:response.headers.location});});request.on('error',reject);request.end();});assert.equal(www.status,308,path);assert.equal(www.location,'https://pmbility.com'+path,path);}
console.log(`HTTP checks passed: ${checked} canonical pages, 20 blog listings, sitemap, robots, 404s and ${redirects.length} legacy redirects.`);


// Office downloads must return actual, complete packages and safe attachment headers.
const templates=JSON.parse(fs.readFileSync(new URL('../data/template-files.json',import.meta.url),'utf8'));
for(const [name,item]of Object.entries(templates)){
 const response=await get('/templates/'+name);assert.equal(response.status,200,name);
 assert.equal(response.headers.get('content-type'),item.mime,name);
 assert.ok(response.headers.get('content-disposition')?.includes(item.filename),name);
 assert.equal(response.headers.get('x-robots-tag'),'noindex');
 assert.deepEqual(Buffer.from(await response.arrayBuffer()),Buffer.from(item.base64,'base64'),name);
}
assert.equal((await get('/templates/pl/missing.xlsx')).status,404);
console.log('18 Office downloads passed: byte comparison, MIME types, filenames and noindex.');

for(const locale of ['pl','en'])for(const id of ['start','raci','ryzyka','zalozenia','evm']){const response=await get(`/templates/${locale}/${id}.md`);assert.equal(response.status,308);assert.equal(response.headers.get('location'),`/templates/${locale}/${id}.xlsx`);}
console.log('10 legacy Markdown links redirect to ready-to-use Excel templates.');
