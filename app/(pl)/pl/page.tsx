import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { HomePage, homeCopy } from "@/components/HomePage";

const pageMetadata: Metadata = {
  title: homeCopy.pl.metaTitle,
  description: homeCopy.pl.metaDescription,
  alternates: {
    canonical: "/pl/",
    languages: {
      pl: "/pl/",
      en: "/en/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishHomePage() {
  return <PageContext path="/pl" title={String(metadata.title)} description={metadata.description || ""}><HomePage locale="pl" /></PageContext>;
}
