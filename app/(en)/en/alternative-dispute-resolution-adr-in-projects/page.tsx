import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { AdrArticlePage } from "@/components/AdrArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/alternative-dispute-resolution-adr-in-projects/",languages:{pl:"/pl/alternatywne-rozwiazywanie-sporow-adr-w-projektach/",en:"/en/alternative-dispute-resolution-adr-in-projects/"}},
  title: "Alternative Dispute Resolution (ADR) in Projects | PMbility",
  description:
    "Learn ADR methods: mediation, arbitration, negotiation, and conciliation, and how they support project conflict resolution."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/alternative-dispute-resolution-adr-in-projects" title={String(metadata.title)} description={metadata.description || ""}><AdrArticlePage locale="en" /></PageContext>;
}
