import { withSocial } from "@/lib/site";
import { ResourcesPage } from "@/components/ResourcesPage";
import { PageContext } from "@/components/PageContext";
export const metadata=withSocial({title:"Szablony zarządzania projektami do pobrania | PMbility",description:"Pobierz macierz RACI, rejestr ryzyk, rejestr założeń, arkusz EVM i checklistę projektu.",alternates:{canonical:"/pl/materialy/",languages:{pl:"/pl/materialy/",en:"/en/materialy/"}}});
export default function Page(){return <PageContext path="/pl/materialy" title={metadata.title} description={metadata.description}><ResourcesPage locale="pl" /></PageContext>;}
