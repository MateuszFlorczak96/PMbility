import type { Metadata } from "next";
import { ContactPage, contactCopy } from "../../../components/ContactPage";

export const metadata: Metadata = {
  title: contactCopy.en.metaTitle,
  description: contactCopy.en.metaDescription,
  alternates: {
    canonical: "/en/kontakt",
    languages: {
      pl: "/pl/kontakt",
      en: "/en/kontakt"
    }
  }
};

export default function EnglishContactPage() {
  return <ContactPage locale="en" />;
}
