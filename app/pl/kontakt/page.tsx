import type { Metadata } from "next";
import { ContactPage, contactCopy } from "../../../components/ContactPage";

export const metadata: Metadata = {
  title: contactCopy.pl.metaTitle,
  description: contactCopy.pl.metaDescription,
  alternates: {
    canonical: "/pl/kontakt",
    languages: {
      pl: "/pl/kontakt",
      en: "/en/kontakt"
    }
  }
};

export default function PolishContactPage() {
  return <ContactPage locale="pl" />;
}
