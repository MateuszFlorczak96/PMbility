import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { IshikawaPage } from "@/components/IshikawaPage";

const pageMetadata: Metadata = {
  title: "Ishikawa Diagram - cause-and-effect analysis | PMbility",
  description:
    "Create an Ishikawa diagram online. Describe the problem, add categories and causes, then analyze factors affecting project quality, process, or risk.",
  alternates: {
    canonical: "/en/diagram-ishikawy/",
    languages: {
      pl: "/pl/diagram-ishikawy/",
      en: "/en/diagram-ishikawy/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishIshikawaPage() {
  return <PageContext path="/en/diagram-ishikawy" title={String(metadata.title)} description={metadata.description || ""}><IshikawaPage locale="en" /></PageContext>;
}
