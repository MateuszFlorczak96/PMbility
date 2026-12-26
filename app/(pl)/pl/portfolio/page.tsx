import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { PortfolioPage, portfolioCopy } from "@/components/PortfolioPage";

const pageMetadata: Metadata = {
  title: portfolioCopy.pl.metaTitle,
  description: portfolioCopy.pl.metaDescription,
  alternates: {
    canonical: "/pl/portfolio/",
    languages: {
      pl: "/pl/portfolio/",
      en: "/en/portfolio/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishPortfolioPage() {
  return <PageContext path="/pl/portfolio" title={String(metadata.title)} description={metadata.description || ""}><PortfolioPage locale="pl" /></PageContext>;
}
