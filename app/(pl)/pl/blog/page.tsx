import { withSocial } from "@/lib/site";
import { BlogPage,blogCopy } from "@/components/BlogPage";
import { PageContext } from "@/components/PageContext";
import posts from "@/data/blog-posts.json";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
type Props={searchParams:Promise<{page?:string|string[]}>};
function pageNumber(value:string|string[]|undefined){if(value===undefined)return 1;if(typeof value!=="string"||!/^\d+$/.test(value))return 0;const p=Number(value);return p>=1&&p<=Math.ceil(posts.pl.length/6)?p:0;}
export async function generateMetadata({searchParams}:Props):Promise<Metadata>{const page=pageNumber((await searchParams).page);if(!page)return {robots:{index:false,follow:true}};const suffix=page>1?"?page="+page:"";return withSocial({title:blogCopy.pl.metaTitle+(page>1?" — strona "+page:""),description:blogCopy.pl.metaDescription,alternates:{canonical:"/pl/blog/"+suffix,languages:{pl:"/pl/blog/"+suffix,en:"/en/blog/"+suffix}}});}
export default async function Page({searchParams}:Props){const page=pageNumber((await searchParams).page);if(!page)notFound();return <PageContext path="/pl/blog" title={blogCopy.pl.metaTitle} description={blogCopy.pl.metaDescription}><BlogPage locale="pl" page={page}/></PageContext>;}

