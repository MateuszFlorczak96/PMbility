import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/model-tuckmana-etapy-rozwoju-zespolu/",languages:{pl:"/pl/model-tuckmana-etapy-rozwoju-zespolu/",en:"/en/model-tuckmana-etapy-rozwoju-zespolu/"}},
  title: "Tuckman's model - stages of team development | PMbility",
  description: "Learn Tuckman's stages of team development: forming, storming, norming, performing, and adjourning."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/model-tuckmana-etapy-rozwoju-zespolu" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="tuckman" locale="en" /></PageContext>;
}
