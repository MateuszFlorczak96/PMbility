import type { Metadata } from "next";
import { LittlesLawArticlePage } from "../../../components/LittlesLawArticlePage";

export const metadata: Metadata = {
  title: "Little’s Law - WIP, cycle time, and throughput | PMbility",
  description:
    "Learn Little’s Law and the relationship between WIP, throughput, and cycle time. See the formula, examples, and project applications.",
  alternates: {
    canonical: "/en/littles-law-relationship-between-time-wip-and-throughput",
    languages: {
      pl: "/pl/prawo-littlea-zwiazek-miedzy-czasem-wip-i-przepustowoscia",
      en: "/en/littles-law-relationship-between-time-wip-and-throughput"
    }
  }
};

export default function EnglishLittlesLawArticlePage() {
  return <LittlesLawArticlePage locale="en" />;
}
