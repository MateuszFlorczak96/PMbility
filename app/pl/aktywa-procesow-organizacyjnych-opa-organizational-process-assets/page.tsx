import { BatchArticlePage } from "@/components/BatchArticlePage";

export const metadata = {
  title: "Aktywa procesów organizacyjnych OPA | PMbility",
  description: "Dowiedz się, czym są OPA i jak wykorzystać firmowe standardy, szablony oraz lekcje wyniesione w projektach."
};

export default function Page() {
  return <BatchArticlePage articleId="opa" locale="pl" />;
}
