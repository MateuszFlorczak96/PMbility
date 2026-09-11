import type { Metadata } from "next";
import { CommunicationChannelsPage } from "../../../components/CommunicationChannelsPage";

export const metadata: Metadata = {
  title: "Liczba kanałów komunikacji - wzór i kalkulator | PMbility",
  description:
    "Oblicz liczbę kanałów komunikacji w projekcie za pomocą wzoru n(n-1)/2. Sprawdź, jak liczba osób wpływa na złożoność komunikacji.",
  alternates: {
    canonical: "/pl/kanal-komunikacji",
    languages: {
      pl: "/pl/kanal-komunikacji",
      en: "/en/kanal-komunikacji"
    }
  }
};

export default function PolishCommunicationChannelsPage() {
  return <CommunicationChannelsPage locale="pl" />;
}
