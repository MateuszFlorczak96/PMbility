import files from '@/data/template-files.json';
const templates: Record<string,{base64:string;filename:string;mime:string}>=files;
export const dynamic='force-static';
export const dynamicParams=false;
export function generateStaticParams(){return Object.keys(templates).map(key=>{const [locale,file]=key.split('/');return {locale,file};});}
export async function GET(_request:Request,{params}:{params:Promise<{locale:string;file:string}>}){
 const {locale,file}=await params;const item=templates[`${locale}/${file}`];
 if(!item)return new Response('Not found',{status:404});
 return new Response(Buffer.from(item.base64,'base64'),{headers:{'Content-Type':item.mime,'Content-Disposition':`attachment; filename="${item.filename}"`,'X-Content-Type-Options':'nosniff','Cache-Control':'public, max-age=3600','X-Robots-Tag':'noindex'}});
}
