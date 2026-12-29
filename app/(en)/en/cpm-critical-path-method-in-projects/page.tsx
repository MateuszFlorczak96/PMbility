import {withSocial} from "@/lib/site";
import {PageContext} from "@/components/PageContext";
import {ToolMethodGuide} from "@/components/ToolMethodGuide";
export const metadata=withSocial({"title": "CPM — how to find a project’s critical path | PMbility", "description": "Calculate early and late dates, total float and the critical path using a worked CPM example.", "alternates": {canonical: "/en/cpm-critical-path-method-in-projects/", languages: {"pl": "/pl/metoda-cpm-sciezka-krytyczna-w-projekcie/", "en": "/en/cpm-critical-path-method-in-projects/"}}});
export default function Page(){return <PageContext path="/en/cpm-critical-path-method-in-projects" title={String(metadata.title)} description={metadata.description||""}><ToolMethodGuide tool="cpm" locale="en"/></PageContext>;}
