import { withSocial } from "@/lib/site";
import { ResourcesPage } from "@/components/ResourcesPage";
import { PageContext } from "@/components/PageContext";
export const metadata=withSocial({title:"Project management templates | PMbility",description:"Download a RACI matrix, risk register, assumption log, EVM worksheet and project checklist.",alternates:{canonical:"/en/materialy/",languages:{pl:"/pl/materialy/",en:"/en/materialy/"}}});
export default function Page(){return <PageContext path="/en/materialy" title={metadata.title} description={metadata.description}><ResourcesPage locale="en" /></PageContext>;}
