import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { TailoringArticlePage } from "@/components/TailoringArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/tailoring-dostosowanie-podejscia-do-projektu/",languages:{pl:"/pl/tailoring-dostosowanie-podejscia-do-projektu/",en:"/en/tailoring-adapting-the-approach-to-the-project/"}},
  title: "Tailoring - dostosowanie podejścia do projektu | PMbility",
  description:
    "Poznaj tailoring w zarządzaniu projektami: dopasowanie podejścia, procesów, cyklu życia, dokumentacji i narzędzi do kontekstu projektu."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/tailoring-dostosowanie-podejscia-do-projektu" title={String(metadata.title)} description={metadata.description || ""}><TailoringArticlePage locale="pl" /></PageContext>;
}
