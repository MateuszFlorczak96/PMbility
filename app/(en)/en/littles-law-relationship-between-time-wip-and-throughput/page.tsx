import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { LittlesLawArticlePage } from "@/components/LittlesLawArticlePage";

const pageMetadata: Metadata = {
  title: "Little’s Law - WIP, cycle time, and throughput | PMbility",
  description:
    "Learn Little’s Law and the relationship between WIP, throughput, and cycle time. See the formula, examples, and project applications.",
  alternates: {
    canonical: "/en/littles-law-relationship-between-time-wip-and-throughput/",
    languages: {
      pl: "/pl/prawo-littlea-zwiazek-miedzy-czasem-wip-i-przepustowoscia/",
      en: "/en/littles-law-relationship-between-time-wip-and-throughput/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishLittlesLawArticlePage() {
  return <PageContext path="/en/littles-law-relationship-between-time-wip-and-throughput" title={String(metadata.title)} description={metadata.description || ""}><LittlesLawArticlePage locale="en" /></PageContext>;
}
