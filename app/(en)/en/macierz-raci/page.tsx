import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { RaciPage } from "@/components/RaciPage";

const pageMetadata: Metadata = {
  title: "RACI Matrix - project roles and responsibilities | PMbility",
  description:
    "Create a RACI matrix online. Define Responsible, Accountable, Consulted, and Informed roles, validate the matrix, and generate an XLS file.",
  alternates: {
    canonical: "/en/macierz-raci/",
    languages: {
      pl: "/pl/macierz-raci/",
      en: "/en/macierz-raci/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishRaciPage() {
  return <PageContext path="/en/macierz-raci" title={String(metadata.title)} description={metadata.description || ""}><RaciPage locale="en" /></PageContext>;
}
