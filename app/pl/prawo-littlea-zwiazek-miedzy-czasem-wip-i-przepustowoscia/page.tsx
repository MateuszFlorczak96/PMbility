import type { Metadata } from "next";
import { LittlesLawArticlePage } from "../../../components/LittlesLawArticlePage";

export const metadata: Metadata = {
  title: "Prawo Little’a - WIP, cycle time i throughput | PMbility",
  description:
    "Poznaj Prawo Little’a i zależność między WIP, throughput oraz cycle time. Zobacz wzór, przykłady i zastosowanie w projektach.",
  alternates: {
    canonical: "/pl/prawo-littlea-zwiazek-miedzy-czasem-wip-i-przepustowoscia",
    languages: {
      pl: "/pl/prawo-littlea-zwiazek-miedzy-czasem-wip-i-przepustowoscia",
      en: "/en/littles-law-relationship-between-time-wip-and-throughput"
    }
  }
};

export default function PolishLittlesLawArticlePage() {
  return <LittlesLawArticlePage locale="pl" />;
}
