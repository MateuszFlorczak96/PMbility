import type { Metadata } from "next";
import { PortfolioPage, portfolioCopy } from "../../../components/PortfolioPage";

export const metadata: Metadata = {
  title: portfolioCopy.en.metaTitle,
  description: portfolioCopy.en.metaDescription,
  alternates: {
    canonical: "/en/portfolio",
    languages: {
      pl: "/pl/portfolio",
      en: "/en/portfolio"
    }
  }
};

export default function EnglishPortfolioPage() {
  return <PortfolioPage locale="en" />;
}
