import {withSocial} from "@/lib/site";
import {PageContext} from "@/components/PageContext";
import {ToolMethodGuide} from "@/components/ToolMethodGuide";
export const metadata=withSocial({"title": "Metoda CPM — jak wyznaczyć ścieżkę krytyczną projektu? | PMbility", "description": "Policz najwcześniejsze i najpóźniejsze terminy, zapas całkowity i ścieżkę krytyczną na prostym przykładzie CPM.", "alternates": {canonical: "/pl/metoda-cpm-sciezka-krytyczna-w-projekcie/", languages: {"pl": "/pl/metoda-cpm-sciezka-krytyczna-w-projekcie/", "en": "/en/cpm-critical-path-method-in-projects/"}}});
export default function Page(){return <PageContext path="/pl/metoda-cpm-sciezka-krytyczna-w-projekcie" title={String(metadata.title)} description={metadata.description||""}><ToolMethodGuide tool="cpm" locale="pl"/></PageContext>;}
