import type { Metadata } from "next";
import { AboutPage, aboutCopy } from "../../../components/AboutPage";

export const metadata: Metadata = {
  title: aboutCopy.en.metaTitle,
  description: aboutCopy.en.metaDescription,
  alternates: {
    canonical: "/en/o-mnie",
    languages: {
      pl: "/pl/o-mnie",
      en: "/en/o-mnie"
    }
  }
};

export default function EnglishAboutPage() {
  return <AboutPage locale="en" />;
}
