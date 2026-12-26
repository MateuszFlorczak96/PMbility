import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/model-tuckmana-etapy-rozwoju-zespolu/",languages:{pl:"/pl/model-tuckmana-etapy-rozwoju-zespolu/",en:"/en/model-tuckmana-etapy-rozwoju-zespolu/"}},
  title: "Model Tuckmana - etapy rozwoju zespołu | PMbility",
  description: "Poznaj etapy rozwoju zespołu według Tuckmana: forming, storming, norming, performing i adjourning."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/model-tuckmana-etapy-rozwoju-zespolu" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="tuckman" locale="pl" /></PageContext>;
}
