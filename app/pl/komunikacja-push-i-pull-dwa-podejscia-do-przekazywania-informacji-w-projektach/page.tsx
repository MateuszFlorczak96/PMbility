import type { Metadata } from "next";
import { PushPullArticlePage } from "../../../components/PushPullArticlePage";

export const metadata: Metadata = {
  title: "Komunikacja Push i Pull - dwa podejścia w projektach | PMbility",
  description:
    "Poznaj różnice między komunikacją push i pull, ich cechy, przykłady, zalety, wady oraz zastosowanie w zarządzaniu projektami.",
  alternates: {
    canonical: "/pl/komunikacja-push-i-pull-dwa-podejscia-do-przekazywania-informacji-w-projektach",
    languages: {
      pl: "/pl/komunikacja-push-i-pull-dwa-podejscia-do-przekazywania-informacji-w-projektach",
      en: "/en/push-and-pull-communication-two-approaches-to-sharing-information-in-projects"
    }
  }
};

export default function PolishPushPullArticlePage() {
  return <PushPullArticlePage locale="pl" />;
}
