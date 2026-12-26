import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { ContactPage, contactCopy } from "@/components/ContactPage";

const pageMetadata: Metadata = {
  title: contactCopy.en.metaTitle,
  description: contactCopy.en.metaDescription,
  alternates: {
    canonical: "/en/kontakt/",
    languages: {
      pl: "/pl/kontakt/",
      en: "/en/kontakt/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishContactPage() {
  return <PageContext path="/en/kontakt" title={String(metadata.title)} description={metadata.description || ""}><ContactPage locale="en" /></PageContext>;
}
