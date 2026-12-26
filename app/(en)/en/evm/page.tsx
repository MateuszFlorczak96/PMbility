import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { EvmPage } from "@/components/EvmPage";

const pageMetadata: Metadata = {
  title: "EVM Calculator - Earned Value Management | PMbility",
  description:
    "Calculate EVM indicators online: EV, PV, AC, CPI, SPI, CV, SV, EAC, ETC, VAC, and TCPI. Check project budget, schedule, and forecast.",
  alternates: {
    canonical: "/en/evm/",
    languages: {
      pl: "/pl/evm/",
      en: "/en/evm/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishEvmPage() {
  return <PageContext path="/en/evm" title={String(metadata.title)} description={metadata.description || ""}><EvmPage locale="en" /></PageContext>;
}
