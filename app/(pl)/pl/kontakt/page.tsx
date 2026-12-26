import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { ContactPage, contactCopy } from "@/components/ContactPage";

const pageMetadata: Metadata = {
  title: contactCopy.pl.metaTitle,
  description: contactCopy.pl.metaDescription,
  alternates: {
    canonical: "/pl/kontakt/",
    languages: {
      pl: "/pl/kontakt/",
      en: "/en/kontakt/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishContactPage() {
  return <PageContext path="/pl/kontakt" title={String(metadata.title)} description={metadata.description || ""}><ContactPage locale="pl" /></PageContext>;
}
