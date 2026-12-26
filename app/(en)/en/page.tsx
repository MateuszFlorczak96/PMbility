import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { HomePage, homeCopy } from "@/components/HomePage";

const pageMetadata: Metadata = {
  title: homeCopy.en.metaTitle,
  description: homeCopy.en.metaDescription,
  alternates: {
    canonical: "/en/",
    languages: {
      pl: "/pl/",
      en: "/en/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishHomePage() {
  return <PageContext path="/en" title={String(metadata.title)} description={metadata.description || ""}><HomePage locale="en" /></PageContext>;
}
