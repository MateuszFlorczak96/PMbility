import type { MetadataRoute } from "next";
import routes from "@/data/routes.json";
import posts from "@/data/blog-posts.json";
import { SITE_URL } from "@/lib/site";
export default function sitemap():MetadataRoute.Sitemap {
 const entries=routes.map(r=>({url:SITE_URL+r.path+'/',alternates:{languages:{pl:SITE_URL+(r.locale==='pl'?r.path:r.alternate)+'/',en:SITE_URL+(r.locale==='en'?r.path:r.alternate)+'/'}}}));
 for(const locale of ['pl','en'] as const)for(let page=2;page<=Math.ceil(posts[locale].length/6);page++)entries.push({url:`${SITE_URL}/${locale}/blog/?page=${page}`,alternates:{languages:{pl:`${SITE_URL}/pl/blog/?page=${page}`,en:`${SITE_URL}/en/blog/?page=${page}`}}});
 return entries;
}
