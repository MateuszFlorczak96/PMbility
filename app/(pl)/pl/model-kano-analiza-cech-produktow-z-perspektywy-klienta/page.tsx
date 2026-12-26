import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { KanoModelArticlePage } from "@/components/KanoModelArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/model-kano-analiza-cech-produktow-z-perspektywy-klienta/",languages:{pl:"/pl/model-kano-analiza-cech-produktow-z-perspektywy-klienta/",en:"/en/kano-model-product-features-from-the-customer-perspective/"}},
  title: "Model Kano - analiza cech produktów z perspektywy klienta | PMbility",
  description:
    "Dowiedz się, jak Model Kano pomaga analizować potrzeby klientów, klasyfikować cechy produktu i priorytetyzować funkcje zwiększające satysfakcję."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/model-kano-analiza-cech-produktow-z-perspektywy-klienta" title={String(metadata.title)} description={metadata.description || ""}><KanoModelArticlePage locale="pl" /></PageContext>;
}
