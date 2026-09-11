import type { Metadata } from "next";
import { EvmPage } from "../../../components/EvmPage";

export const metadata: Metadata = {
  title: "Kalkulator EVM - Earned Value Management | PMbility",
  description:
    "Oblicz wskaźniki EVM online: EV, PV, AC, CPI, SPI, CV, SV, EAC, ETC, VAC i TCPI. Sprawdź budżet, harmonogram i prognozę projektu.",
  alternates: {
    canonical: "/pl/evm",
    languages: {
      pl: "/pl/evm",
      en: "/en/evm"
    }
  }
};

export default function PolishEvmPage() {
  return <EvmPage locale="pl" />;
}
