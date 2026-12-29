import fs from "node:fs";
const migrationRedirects=JSON.parse(fs.readFileSync(new URL("./data/redirects.json",import.meta.url),"utf8")).map(r=>({...r,source:encodeURI(r.source).replace(/[(){}\[\]+?:*]/g,"\\$&")}));
const legacyTemplateRedirects=['pl','en'].flatMap(locale=>['start','raci','ryzyka','zalozenia','evm'].map(id=>({source:`/templates/${locale}/${id}.md`,destination:`/templates/${locale}/${id}.xlsx`,permanent:true})));
const wwwHost = [{ type: "host", value: "www\\.pmbility\\.com" }];
export default {
  trailingSlash: true,
  experimental: { globalNotFound: true },
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/", has: wwwHost, destination: "https://pmbility.com/", permanent: true },
      { source: "/:path(.*\\..*)", has: wwwHost, destination: "https://pmbility.com/:path", permanent: true },
      { source: "/:path*", has: wwwHost, destination: "https://pmbility.com/:path*/", permanent: true },
      ...legacyTemplateRedirects,
      ...migrationRedirects
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" }
    ] }];
  }
};

