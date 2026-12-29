import { withSocial } from "@/lib/site";
import { ResourcesPage } from "@/components/ResourcesPage";
import { PageContext } from "@/components/PageContext";
export const metadata=withSocial({title:"Szablony zarządzania projektami do pobrania | PMbility",description:"Bezpłatne szablony Excel (.xlsx): karta projektu, RACI, RAID, ryzyka, EVM, status, zmiany i gotowość ERP. Instrukcje i wypełnione przykłady.",alternates:{canonical:"/pl/materialy/",languages:{pl:"/pl/materialy/",en:"/en/materialy/"}}});
export default function Page(){return <PageContext path="/pl/materialy" title={metadata.title} description={metadata.description}><ResourcesPage locale="pl" /></PageContext>;}

