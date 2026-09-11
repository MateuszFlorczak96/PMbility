import type { Metadata } from "next";
import { ValueStreamMappingArticlePage } from "@/components/ValueStreamMappingArticlePage";

export const metadata: Metadata = {
  title: "Value Stream Mapping (VSM) - how to analyze and improve processes | PMbility",
  description:
    "Learn what Value Stream Mapping is, how to create it, and how to use it to eliminate waste in processes."
};

export default function Page() {
  return <ValueStreamMappingArticlePage locale="en" />;
}
