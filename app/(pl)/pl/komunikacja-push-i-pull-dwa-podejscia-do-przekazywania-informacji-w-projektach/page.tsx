import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { PushPullArticlePage } from "@/components/PushPullArticlePage";

const pageMetadata: Metadata = {
  title: "Komunikacja Push i Pull - dwa podejścia w projektach | PMbility",
  description:
    "Poznaj różnice między komunikacją push i pull, ich cechy, przykłady, zalety, wady oraz zastosowanie w zarządzaniu projektami.",
  alternates: {
    canonical: "/pl/komunikacja-push-i-pull-dwa-podejscia-do-przekazywania-informacji-w-projektach/",
    languages: {
      pl: "/pl/komunikacja-push-i-pull-dwa-podejscia-do-przekazywania-informacji-w-projektach/",
      en: "/en/push-and-pull-communication-two-approaches-to-sharing-information-in-projects/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishPushPullArticlePage() {
  return <PageContext path="/pl/komunikacja-push-i-pull-dwa-podejscia-do-przekazywania-informacji-w-projektach" title={String(metadata.title)} description={metadata.description || ""}><PushPullArticlePage locale="pl" /></PageContext>;
}
