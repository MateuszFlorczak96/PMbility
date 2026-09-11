import type { Metadata } from "next";
import { CommunicationChannelsPage } from "../../../components/CommunicationChannelsPage";

export const metadata: Metadata = {
  title: "Communication Channels Calculator - formula and tool | PMbility",
  description:
    "Calculate the number of communication channels in a project with the n(n-1)/2 formula. See how team size affects communication complexity.",
  alternates: {
    canonical: "/en/kanal-komunikacji",
    languages: {
      pl: "/pl/kanal-komunikacji",
      en: "/en/kanal-komunikacji"
    }
  }
};

export default function EnglishCommunicationChannelsPage() {
  return <CommunicationChannelsPage locale="en" />;
}
