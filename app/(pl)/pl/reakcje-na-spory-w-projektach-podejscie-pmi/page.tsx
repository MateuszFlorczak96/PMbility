import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { DisputeReactionsArticlePage } from "@/components/DisputeReactionsArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/reakcje-na-spory-w-projektach-podejscie-pmi/",languages:{pl:"/pl/reakcje-na-spory-w-projektach-podejscie-pmi/",en:"/en/dispute-reactions-in-projects-pmi-approach/"}},
  title: "Reakcje na spory w projektach - podejście PMI | PMbility",
  description:
    "Poznaj sześć technik rozwiązywania konfliktów według PMI: unikanie, wygładzanie, kompromis, wymuszanie, współpracę i uległość."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/reakcje-na-spory-w-projektach-podejscie-pmi" title={String(metadata.title)} description={metadata.description || ""}><DisputeReactionsArticlePage locale="pl" /></PageContext>;
}
