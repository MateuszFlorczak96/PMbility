import type { Metadata } from "next";
import { CpmPage } from "../../../components/CpmPage";

export const metadata: Metadata = {
  title: "CPM - critical path calculator | PMbility",
  description:
    "Create a project critical path online. Enter tasks, durations, and predecessors, and the CPM calculator will generate results and an AON diagram.",
  alternates: {
    canonical: "/en/cpm",
    languages: {
      pl: "/pl/cpm",
      en: "/en/cpm"
    }
  }
};

export default function EnglishCpmPage() {
  return <CpmPage locale="en" />;
}
