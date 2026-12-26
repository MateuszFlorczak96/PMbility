import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { ValueStreamMappingArticlePage } from "@/components/ValueStreamMappingArticlePage";

const pageMetadata: Metadata = {
  alternates: { canonical: "/en/mapa-strumienia-wartosci-value-stream-mapping/", languages: { pl: "/pl/mapa-strumienia-wartosci-value-stream-mapping/", en: "/en/mapa-strumienia-wartosci-value-stream-mapping/" } },
  title: "Value Stream Mapping (VSM) - how to analyze and improve processes | PMbility",
  description:
    "Learn what Value Stream Mapping is, how to create it, and how to use it to eliminate waste in processes."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/mapa-strumienia-wartosci-value-stream-mapping" title={String(metadata.title)} description={metadata.description || ""}><ValueStreamMappingArticlePage locale="en" /></PageContext>;
}
