import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { PokaYokeArticlePage } from "@/components/PokaYokeArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/poka-yoke-w-lean-management/",languages:{pl:"/pl/poka-yoke-w-lean-management/",en:"/en/poka-yoke-in-lean-management/"}},
  title: "Poka-Yoke w Lean Management | PMbility",
  description:
    "Poznaj Poka-Yoke w Lean Management: zabezpieczanie procesów przed błędami, zasady, wdrożenie, przykłady, korzyści i najczęstsze błędy."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/poka-yoke-w-lean-management" title={String(metadata.title)} description={metadata.description || ""}><PokaYokeArticlePage locale="pl" /></PageContext>;
}
