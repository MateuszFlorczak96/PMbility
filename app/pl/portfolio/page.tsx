import type { Metadata } from "next";
import { PortfolioPage, portfolioCopy } from "../../../components/PortfolioPage";

export const metadata: Metadata = {
  title: portfolioCopy.pl.metaTitle,
  description: portfolioCopy.pl.metaDescription,
  alternates: {
    canonical: "/pl/portfolio",
    languages: {
      pl: "/pl/portfolio",
      en: "/en/portfolio"
    }
  }
};

export default function PolishPortfolioPage() {
  return <PortfolioPage locale="pl" />;
}
