import type { Metadata } from "next";
import { HomePage, homeCopy } from "../../components/HomePage";

export const metadata: Metadata = {
  title: homeCopy.pl.metaTitle,
  description: homeCopy.pl.metaDescription,
  alternates: {
    canonical: "/pl",
    languages: {
      pl: "/pl",
      en: "/en"
    }
  }
};

export default function PolishHomePage() {
  return <HomePage locale="pl" />;
}
