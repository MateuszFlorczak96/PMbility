const fs=require('node:fs'),path=require('node:path');const root=path.resolve(__dirname,'..');
const skip=new Set(['.git','.pnpm-store','node_modules','.next','validation']);
const walk=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(d=>d.isDirectory()?(skip.has(d.name)?[]:walk(path.join(p,d.name))):[path.join(p,d.name)]);
const files=walk(root).filter(p=>/\.(tsx?|mjs|cjs|json|css|md|yml)$/i.test(p)||/\.(gitignore|gitattributes)$/.test(p));
const routes=new Set(JSON.parse(fs.readFileSync(path.join(root,'data/routes.json'),'utf8')).map(r=>r.path));
const bad=[];
for(const p of files.filter(p=>/\.(tsx?|json)$/.test(p)&&!p.includes(path.sep+'scripts'+path.sep))){const s=fs.readFileSync(p,'utf8');for(const m of s.matchAll(/href\s*(?:=|:)\s*["'](\/(?:pl|en)(?:\/[^"']*)?)["']/g)){const url=m[1].split(/[?#]/)[0].replace(/\/$/,'');if(!routes.has(url))bad.push({file:path.relative(root,p),url});}for(const m of s.matchAll(/["'](\/images\/[^"']+)["']/g))if(!fs.existsSync(path.join(root,'public',m[1])))bad.push({file:path.relative(root,p),asset:m[1]});}
console.log(JSON.stringify({scannedTextFiles:files.length,brokenLiteralLinksOrImages:bad}));if(bad.length)process.exitCode=1;
