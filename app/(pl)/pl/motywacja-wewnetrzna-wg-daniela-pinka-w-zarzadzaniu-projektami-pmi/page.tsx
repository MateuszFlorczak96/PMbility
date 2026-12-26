import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { PinkMotivationArticlePage } from "@/components/PinkMotivationArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/motywacja-wewnetrzna-wg-daniela-pinka-w-zarzadzaniu-projektami-pmi/",languages:{pl:"/pl/motywacja-wewnetrzna-wg-daniela-pinka-w-zarzadzaniu-projektami-pmi/",en:"/en/daniel-pink-intrinsic-motivation-in-project-management/"}},
  title: "Motywacja wewnętrzna Daniela Pinka w projektach | PMbility",
  description:
    "Poznaj trzy filary motywacji wewnętrznej wg Daniela Pinka: autonomię, mistrzostwo i cel w zarządzaniu projektami."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/motywacja-wewnetrzna-wg-daniela-pinka-w-zarzadzaniu-projektami-pmi" title={String(metadata.title)} description={metadata.description || ""}><PinkMotivationArticlePage locale="pl" /></PageContext>;
}
