import {withSocial} from "@/lib/site";
import {PageContext} from "@/components/PageContext";
import {ToolMethodGuide} from "@/components/ToolMethodGuide";
export const metadata=withSocial({"title": "Project communication channels — formula and example | PMbility", "description": "Calculate n × (n − 1) / 2 potential communication channels and use the result to plan team communication.", "alternates": {canonical: "/en/project-communication-channels-formula-and-example/", languages: {"pl": "/pl/kanaly-komunikacji-w-projekcie-wzor-i-przyklad/", "en": "/en/project-communication-channels-formula-and-example/"}}});
export default function Page(){return <PageContext path="/en/project-communication-channels-formula-and-example" title={String(metadata.title)} description={metadata.description||""}><ToolMethodGuide tool="communication" locale="en"/></PageContext>;}
