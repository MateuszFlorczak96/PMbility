import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { CpmPage } from "@/components/CpmPage";

const pageMetadata: Metadata = {
  title: "CPM - critical path calculator | PMbility",
  description:
    "Create a project critical path online. Enter tasks, durations, and predecessors, and the CPM calculator will generate results and an AON diagram.",
  alternates: {
    canonical: "/en/cpm/",
    languages: {
      pl: "/pl/cpm/",
      en: "/en/cpm/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishCpmPage() {
  return <PageContext path="/en/cpm" title={String(metadata.title)} description={metadata.description || ""}><CpmPage locale="en" /></PageContext>;
}
