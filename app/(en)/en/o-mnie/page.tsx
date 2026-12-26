import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { AboutPage, aboutCopy } from "@/components/AboutPage";

const pageMetadata: Metadata = {
  title: aboutCopy.en.metaTitle,
  description: aboutCopy.en.metaDescription,
  alternates: {
    canonical: "/en/o-mnie/",
    languages: {
      pl: "/pl/o-mnie/",
      en: "/en/o-mnie/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishAboutPage() {
  return <PageContext path="/en/o-mnie" title={String(metadata.title)} description={metadata.description || ""}><AboutPage locale="en" /></PageContext>;
}
