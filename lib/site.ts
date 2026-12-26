import type { Metadata } from "next";
export const SITE_URL = "https://pmbility.com";
export const CONTACT_EMAIL = "mateusz.florczak.96@gmail.com";
const googleSiteVerification=process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION||"Qz7xXwkGGIJjCvHcLqqVXEnOgotokoOkj0rshFG-_s4";
export const AUTHOR = { "@type": "Person", "@id": `${SITE_URL}/#author`, name: "Mateusz Florczak", url: `${SITE_URL}/pl/o-mnie/`, sameAs: ["https://www.linkedin.com/in/mateusz-florczak/"] };
export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "PMbility — kalkulatory i narzędzia zarządzania projektami",
  description: "Praktyczne kalkulatory, poradniki i szablony zarządzania projektami. EVM, PERT, RACI, ryzyko i praca zespołu — PMbility Mateusza Florczaka.",
  authors: [{name: AUTHOR.name, url: AUTHOR.url}],
  openGraph: { siteName: "PMbility", type: "website", images: [{ url: "/og/pmbility.png", width:1200,height:630,alt:"PMbility — project management tools" }] },
  twitter: {card:"summary_large_image",images:["/og/pmbility.png"]},
  icons: {icon:"/icon.svg",apple:"/apple-icon.png"},
  verification: {
    google:googleSiteVerification,
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? {other:{"msvalidate.01":process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION}} : {})
  },
  robots: {index:true,follow:true}
};
export function jsonLd(value: unknown) { return JSON.stringify(value).replace(/</g,"\\u003c"); }
export function withSocial<T extends Metadata>(metadata:T):T & Metadata {
 const title=typeof metadata.title==='string'?metadata.title:'PMbility';
 const description=metadata.description||undefined;
 const canonical=metadata.alternates?.canonical;
 const url=typeof canonical==='string'||canonical instanceof URL?canonical:canonical?.url;
 return {...metadata,openGraph:{...siteMetadata.openGraph,title,description,url},twitter:{...siteMetadata.twitter,title,description}};
}
