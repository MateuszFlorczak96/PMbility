import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { PortfolioPage, portfolioCopy } from "@/components/PortfolioPage";

const pageMetadata: Metadata = {
  title: portfolioCopy.en.metaTitle,
  description: portfolioCopy.en.metaDescription,
  alternates: {
    canonical: "/en/portfolio/",
    languages: {
      pl: "/pl/portfolio/",
      en: "/en/portfolio/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishPortfolioPage() {
  return <PageContext path="/en/portfolio" title={String(metadata.title)} description={metadata.description || ""}><PortfolioPage locale="en" /></PageContext>;
}
