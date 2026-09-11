import type { Metadata } from "next";
import { FiveSArticlePage } from "@/components/FiveSArticlePage";

export const metadata: Metadata = {
  title: "5S - workplace organization method in Lean Management | PMbility",
  description:
    "Learn the 5S method in Lean Management: sort, set in order, shine, standardize, and sustain in project work."
};

export default function Page() {
  return <FiveSArticlePage locale="en" />;
}
