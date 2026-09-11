import type { Metadata } from "next";
import { HomePage, homeCopy } from "../../components/HomePage";

export const metadata: Metadata = {
  title: homeCopy.en.metaTitle,
  description: homeCopy.en.metaDescription,
  alternates: {
    canonical: "/en",
    languages: {
      pl: "/pl",
      en: "/en"
    }
  }
};

export default function EnglishHomePage() {
  return <HomePage locale="en" />;
}
