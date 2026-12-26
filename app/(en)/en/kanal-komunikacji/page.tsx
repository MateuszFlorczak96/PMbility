import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { CommunicationChannelsPage } from "@/components/CommunicationChannelsPage";

const pageMetadata: Metadata = {
  title: "Communication Channels Calculator - formula and tool | PMbility",
  description:
    "Calculate the number of communication channels in a project with the n(n-1)/2 formula. See how team size affects communication complexity.",
  alternates: {
    canonical: "/en/kanal-komunikacji/",
    languages: {
      pl: "/pl/kanal-komunikacji/",
      en: "/en/kanal-komunikacji/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishCommunicationChannelsPage() {
  return <PageContext path="/en/kanal-komunikacji" title={String(metadata.title)} description={metadata.description || ""}><CommunicationChannelsPage locale="en" /></PageContext>;
}
