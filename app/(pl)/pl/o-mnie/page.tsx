import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { AboutPage, aboutCopy } from "@/components/AboutPage";

const pageMetadata: Metadata = {
  title: aboutCopy.pl.metaTitle,
  description: aboutCopy.pl.metaDescription,
  alternates: {
    canonical: "/pl/o-mnie/",
    languages: {
      pl: "/pl/o-mnie/",
      en: "/en/o-mnie/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishAboutPage() {
  return <PageContext path="/pl/o-mnie" title={String(metadata.title)} description={metadata.description || ""}><AboutPage locale="pl" /></PageContext>;
}
