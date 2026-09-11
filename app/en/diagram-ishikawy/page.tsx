import type { Metadata } from "next";
import { IshikawaPage } from "../../../components/IshikawaPage";

export const metadata: Metadata = {
  title: "Ishikawa Diagram - cause-and-effect analysis | PMbility",
  description:
    "Create an Ishikawa diagram online. Describe the problem, add categories and causes, then analyze factors affecting project quality, process, or risk.",
  alternates: {
    canonical: "/en/diagram-ishikawy",
    languages: {
      pl: "/pl/diagram-ishikawy",
      en: "/en/diagram-ishikawy"
    }
  }
};

export default function EnglishIshikawaPage() {
  return <IshikawaPage locale="en" />;
}
