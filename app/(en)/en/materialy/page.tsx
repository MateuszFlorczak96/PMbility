import { withSocial } from "@/lib/site";
import { ResourcesPage } from "@/components/ResourcesPage";
import { PageContext } from "@/components/PageContext";
export const metadata=withSocial({title:"Project management templates | PMbility",description:"Free Excel and Word project templates: charter, RACI, RAID, risks, EVM, status, changes and ERP readiness. Includes instructions and completed examples.",alternates:{canonical:"/en/materialy/",languages:{pl:"/pl/materialy/",en:"/en/materialy/"}}});
export default function Page(){return <PageContext path="/en/materialy" title={metadata.title} description={metadata.description}><ResourcesPage locale="en" /></PageContext>;}

