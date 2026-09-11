import type { Metadata } from "next";
import { AboutPage, aboutCopy } from "../../../components/AboutPage";

export const metadata: Metadata = {
  title: aboutCopy.pl.metaTitle,
  description: aboutCopy.pl.metaDescription,
  alternates: {
    canonical: "/pl/o-mnie",
    languages: {
      pl: "/pl/o-mnie",
      en: "/en/o-mnie"
    }
  }
};

export default function PolishAboutPage() {
  return <AboutPage locale="pl" />;
}
