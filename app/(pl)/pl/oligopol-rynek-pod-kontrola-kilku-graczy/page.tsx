import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/oligopol-rynek-pod-kontrola-kilku-graczy/",languages:{pl:"/pl/oligopol-rynek-pod-kontrola-kilku-graczy/",en:"/en/oligopoly-market-controlled-by-few-players/"}},
  title: "Oligopol - rynek pod kontrolą kilku graczy | PMbility",
  description: "Poznaj cechy oligopolu i zobacz, jak niewielka liczba firm wpływa na ceny, konkurencję i strategię."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/oligopol-rynek-pod-kontrola-kilku-graczy" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="oligopoly" locale="pl" /></PageContext>;
}
