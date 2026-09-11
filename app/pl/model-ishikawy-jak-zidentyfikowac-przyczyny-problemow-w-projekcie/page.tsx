import type { Metadata } from "next";
import { IshikawaArticlePage } from "../../../components/IshikawaArticlePage";

export const metadata: Metadata = {
  title: "Model Ishikawy - przyczyny problemów w projekcie | PMbility",
  description:
    "Poznaj model Ishikawy, diagram rybiej ości, klasyfikację 6M i sposób analizy przyczyn problemów w projektach.",
  alternates: {
    canonical: "/pl/model-ishikawy-jak-zidentyfikowac-przyczyny-problemow-w-projekcie",
    languages: {
      pl: "/pl/model-ishikawy-jak-zidentyfikowac-przyczyny-problemow-w-projekcie",
      en: "/en/ishikawa-model-how-to-identify-root-causes-in-projects"
    }
  }
};

export default function PolishIshikawaArticlePage() {
  return <IshikawaArticlePage locale="pl" />;
}
