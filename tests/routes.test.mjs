import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const routes=JSON.parse(read('data/routes.json')),posts=JSON.parse(read('data/blog-posts.json'));
test('all canonical routes have files, unique URLs and reciprocal translations',()=>{
 assert.equal(routes.length,142);assert.equal(new Set(routes.map(r=>r.path)).size,routes.length);
 for(const r of routes){const file=`app/(${r.locale})${r.path}/page.tsx`;assert.ok(fs.existsSync(path.join(root,file)),r.path);assert.equal(routes.find(p=>p.path===r.alternate)?.alternate,r.path);assert.ok(r.title&&r.description,r.path);const source=read(file);assert.match(source,/canonical:/,r.path);assert.match(source,/languages:/,r.path);assert.match(source,/withSocial\(/,r.path);}
});
test('every article is discoverable in paginated blog listings and has its translation',()=>{
 for(const lang of ['pl','en']){assert.equal(posts[lang].length,55);assert.equal(Math.ceil(posts[lang].length/6),10);for(const p of posts[lang])assert.equal(routes.find(r=>r.path===p.href)?.kind,'article',p.href);}
});
test('migration redirects target real pages without chains or loops',()=>{
 const redirects=JSON.parse(read('data/redirects.json'));const sources=new Set(redirects.map(r=>r.source));assert.equal(sources.size,redirects.length);
 for(const r of redirects){assert.ok(routes.some(p=>p.path===r.destination),r.destination);assert.notEqual(r.source,r.destination);assert.ok(!sources.has(r.destination));}
});
test('all optimized images exist, with positive intrinsic sizes; downloads exist',()=>{
 const sizes=JSON.parse(read('data/image-dimensions.json'));for(const [url,size]of Object.entries(sizes)){assert.ok(fs.existsSync(path.join(root,'public',url)));assert.ok(size.width>0&&size.height>0,url);}
 for(const lang of ['pl','en'])for(const id of ['raci','ryzyka','zalozenia','evm','start'])assert.ok(fs.statSync(path.join(root,`public/templates/${lang}/${id}.md`)).size>100);
 for(const asset of ['og/pmbility.png','icon.svg','apple-icon.png'])assert.ok(fs.statSync(path.join(root,'public',asset)).size>0);
});

