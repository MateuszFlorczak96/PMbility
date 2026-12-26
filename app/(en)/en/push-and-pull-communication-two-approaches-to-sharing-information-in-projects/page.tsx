import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { PushPullArticlePage } from "@/components/PushPullArticlePage";

const pageMetadata: Metadata = {
  title: "Push and Pull communication - two approaches in projects | PMbility",
  description:
    "Learn the differences between push and pull communication, their features, examples, advantages, disadvantages, and use in project management.",
  alternates: {
    canonical: "/en/push-and-pull-communication-two-approaches-to-sharing-information-in-projects/",
    languages: {
      pl: "/pl/komunikacja-push-i-pull-dwa-podejscia-do-przekazywania-informacji-w-projektach/",
      en: "/en/push-and-pull-communication-two-approaches-to-sharing-information-in-projects/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishPushPullArticlePage() {
  return <PageContext path="/en/push-and-pull-communication-two-approaches-to-sharing-information-in-projects" title={String(metadata.title)} description={metadata.description || ""}><PushPullArticlePage locale="en" /></PageContext>;
}
