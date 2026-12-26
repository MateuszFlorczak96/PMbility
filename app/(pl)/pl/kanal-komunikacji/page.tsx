import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { CommunicationChannelsPage } from "@/components/CommunicationChannelsPage";

const pageMetadata: Metadata = {
  title: "Liczba kanałów komunikacji - wzór i kalkulator | PMbility",
  description:
    "Oblicz liczbę kanałów komunikacji w projekcie za pomocą wzoru n(n-1)/2. Sprawdź, jak liczba osób wpływa na złożoność komunikacji.",
  alternates: {
    canonical: "/pl/kanal-komunikacji/",
    languages: {
      pl: "/pl/kanal-komunikacji/",
      en: "/en/kanal-komunikacji/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishCommunicationChannelsPage() {
  return <PageContext path="/pl/kanal-komunikacji" title={String(metadata.title)} description={metadata.description || ""}><CommunicationChannelsPage locale="pl" /></PageContext>;
}
