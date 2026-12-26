import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {jsonLd,withSocial,siteMetadata} from '../lib/site.ts';
import config from '../next.config.mjs';
test('JSON-LD keeps article text from terminating its script element',()=>{
 const input={headline:'A </script><script>alert(1)</script>'};const output=jsonLd(input);assert.ok(!output.includes('<'));assert.deepEqual(JSON.parse(output),input);
});
test('social previews use the page title, description and canonical while retaining the shared image',()=>{
 const metadata=withSocial({title:'PERT calculator',description:'Estimate duration',alternates:{canonical:'/en/pert/'}});
 assert.equal(metadata.openGraph.title,'PERT calculator');assert.equal(metadata.openGraph.url,'/en/pert/');assert.equal(metadata.twitter.description,'Estimate duration');assert.ok(metadata.openGraph.images.length>0);
});
test('IndexNow proof file matches its configured key before deployment',()=>{
 const {key}=JSON.parse(fs.readFileSync(new URL('../data/indexnow.json',import.meta.url),'utf8'));assert.match(key,/^[a-zA-Z0-9-]{8,128}$/);assert.equal(fs.readFileSync(new URL(`../public/${key}.txt`,import.meta.url),'utf8').trim(),key);
});
test('verification metadata and redirect paths support the production setup',async()=>{
 assert.ok(siteMetadata.verification.google.length>20);
 const redirects=await config.redirects();
 assert.ok(redirects.some(r=>r.source.includes('%E2%80%93')));
 assert.ok(redirects.filter(r=>!r.has).every(r=>!/[\u0080-\uffff]/.test(r.source)));
});
test('the resolved lockfile matches the exact dependency manifest',()=>{
 const lock=JSON.parse(fs.readFileSync(new URL('../package-lock.json',import.meta.url),'utf8'));
 const pkg=JSON.parse(fs.readFileSync(new URL('../package.json',import.meta.url),'utf8'));
 assert.deepEqual(lock.packages[''].dependencies,pkg.dependencies);assert.deepEqual(lock.packages[''].devDependencies,pkg.devDependencies);
});
