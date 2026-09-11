import type { Metadata } from "next";
import { KaizenArticlePage } from "@/components/KaizenArticlePage";

export const metadata: Metadata = {
  title: "Kaizen - continuous improvement in Lean Management | PMbility",
  description:
    "Learn Kaizen in Lean Management: small improvements, the improvement cycle, project examples, benefits, and implementation mistakes."
};

export default function Page() {
  return <KaizenArticlePage locale="en" />;
}
