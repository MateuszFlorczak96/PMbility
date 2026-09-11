import type { Metadata } from "next";
import { JustInTimeArticlePage } from "@/components/JustInTimeArticlePage";

export const metadata: Metadata = {
  title: "Just in Time (JIT) in Lean Management | PMbility",
  description:
    "Learn Just in Time in Lean Management: principles, project implementation, benefits, risks, and practical examples."
};

export default function Page() {
  return <JustInTimeArticlePage locale="en" />;
}
