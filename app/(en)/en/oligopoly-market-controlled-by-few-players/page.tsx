import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/oligopoly-market-controlled-by-few-players/",languages:{pl:"/pl/oligopol-rynek-pod-kontrola-kilku-graczy/",en:"/en/oligopoly-market-controlled-by-few-players/"}},
  title: "Oligopoly - market controlled by few players | PMbility",
  description: "Learn how oligopoly works and how a few companies influence prices, competition, and strategy."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/oligopoly-market-controlled-by-few-players" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="oligopoly" locale="en" /></PageContext>;
}
