import { withSocial } from "@/lib/site";
import { PrivacyPage } from "@/components/PrivacyPage";
import { PageContext } from "@/components/PageContext";
export const metadata=withSocial({title:"Privacy | PMbility",description:"Information about data, analytics consent and contact.",alternates:{canonical:"/en/prywatnosc/",languages:{pl:"/pl/prywatnosc/",en:"/en/prywatnosc/"}}});
export default function Page(){return <PageContext path="/en/prywatnosc" title={metadata.title} description={metadata.description}><PrivacyPage locale="en" /></PageContext>;}
