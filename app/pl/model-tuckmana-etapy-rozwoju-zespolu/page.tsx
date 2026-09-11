import { BatchArticlePage } from "@/components/BatchArticlePage";

export const metadata = {
  title: "Model Tuckmana - etapy rozwoju zespołu | PMbility",
  description: "Poznaj etapy rozwoju zespołu według Tuckmana: forming, storming, norming, performing i adjourning."
};

export default function Page() {
  return <BatchArticlePage articleId="tuckman" locale="pl" />;
}
