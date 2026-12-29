import {withSocial} from "@/lib/site";
import {PageContext} from "@/components/PageContext";
import {ToolMethodGuide} from "@/components/ToolMethodGuide";
export const metadata=withSocial({"title": "Kanały komunikacji w projekcie — wzór i przykład | PMbility", "description": "Oblicz n × (n − 1) / 2 potencjalnych kanałów komunikacji i wykorzystaj wynik do planowania komunikacji zespołu.", "alternates": {canonical: "/pl/kanaly-komunikacji-w-projekcie-wzor-i-przyklad/", languages: {"pl": "/pl/kanaly-komunikacji-w-projekcie-wzor-i-przyklad/", "en": "/en/project-communication-channels-formula-and-example/"}}});
export default function Page(){return <PageContext path="/pl/kanaly-komunikacji-w-projekcie-wzor-i-przyklad" title={String(metadata.title)} description={metadata.description||""}><ToolMethodGuide tool="communication" locale="pl"/></PageContext>;}
