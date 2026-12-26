import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { LittlesLawArticlePage } from "@/components/LittlesLawArticlePage";

const pageMetadata: Metadata = {
  title: "Prawo Little’a - WIP, cycle time i throughput | PMbility",
  description:
    "Poznaj Prawo Little’a i zależność między WIP, throughput oraz cycle time. Zobacz wzór, przykłady i zastosowanie w projektach.",
  alternates: {
    canonical: "/pl/prawo-littlea-zwiazek-miedzy-czasem-wip-i-przepustowoscia/",
    languages: {
      pl: "/pl/prawo-littlea-zwiazek-miedzy-czasem-wip-i-przepustowoscia/",
      en: "/en/littles-law-relationship-between-time-wip-and-throughput/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishLittlesLawArticlePage() {
  return <PageContext path="/pl/prawo-littlea-zwiazek-miedzy-czasem-wip-i-przepustowoscia" title={String(metadata.title)} description={metadata.description || ""}><LittlesLawArticlePage locale="pl" /></PageContext>;
}
