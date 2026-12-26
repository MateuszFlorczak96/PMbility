import { withSocial } from "@/lib/site";
import { PrivacyPage } from "@/components/PrivacyPage";
import { PageContext } from "@/components/PageContext";
export const metadata=withSocial({title:"Prywatność | PMbility",description:"Informacje o danych, zgodzie na analitykę i kontakcie.",alternates:{canonical:"/pl/prywatnosc/",languages:{pl:"/pl/prywatnosc/",en:"/en/prywatnosc/"}}});
export default function Page(){return <PageContext path="/pl/prywatnosc" title={metadata.title} description={metadata.description}><PrivacyPage locale="pl" /></PageContext>;}
