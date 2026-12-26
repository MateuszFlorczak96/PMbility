import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { PertPage } from "@/components/PertPage";

const pageMetadata: Metadata = {
  title: "PERT Calculator - project duration estimation | PMbility",
  description:
    "Calculate expected duration using PERT. Enter optimistic, most likely, and pessimistic time, and the calculator will return E, SD, variance, and three-point estimation.",
  alternates: {
    canonical: "/en/pert/",
    languages: {
      pl: "/pl/pert/",
      en: "/en/pert/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishPertPage() {
  return <PageContext path="/en/pert" title={String(metadata.title)} description={metadata.description || ""}><PertPage locale="en" /></PageContext>;
}
