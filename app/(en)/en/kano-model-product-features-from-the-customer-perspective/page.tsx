import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { KanoModelArticlePage } from "@/components/KanoModelArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/kano-model-product-features-from-the-customer-perspective/",languages:{pl:"/pl/model-kano-analiza-cech-produktow-z-perspektywy-klienta/",en:"/en/kano-model-product-features-from-the-customer-perspective/"}},
  title: "Kano Model - Product Features from the Customer Perspective | PMbility",
  description:
    "Learn how the Kano Model helps analyze customer needs, classify product features, and prioritize functions that increase satisfaction."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/kano-model-product-features-from-the-customer-perspective" title={String(metadata.title)} description={metadata.description || ""}><KanoModelArticlePage locale="en" /></PageContext>;
}
