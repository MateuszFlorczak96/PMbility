import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { EvmPage } from "@/components/EvmPage";

const pageMetadata: Metadata = {
  title: "Kalkulator EVM - Earned Value Management | PMbility",
  description:
    "Oblicz wskaźniki EVM online: EV, PV, AC, CPI, SPI, CV, SV, EAC, ETC, VAC i TCPI. Sprawdź budżet, harmonogram i prognozę projektu.",
  alternates: {
    canonical: "/pl/evm/",
    languages: {
      pl: "/pl/evm/",
      en: "/en/evm/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishEvmPage() {
  return <PageContext path="/pl/evm" title={String(metadata.title)} description={metadata.description || ""}><EvmPage locale="pl" /></PageContext>;
}
