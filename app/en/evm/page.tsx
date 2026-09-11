import type { Metadata } from "next";
import { EvmPage } from "../../../components/EvmPage";

export const metadata: Metadata = {
  title: "EVM Calculator - Earned Value Management | PMbility",
  description:
    "Calculate EVM indicators online: EV, PV, AC, CPI, SPI, CV, SV, EAC, ETC, VAC, and TCPI. Check project budget, schedule, and forecast.",
  alternates: {
    canonical: "/en/evm",
    languages: {
      pl: "/pl/evm",
      en: "/en/evm"
    }
  }
};

export default function EnglishEvmPage() {
  return <EvmPage locale="en" />;
}
