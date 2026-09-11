import type { Metadata } from "next";
import { PertPage } from "../../../components/PertPage";

export const metadata: Metadata = {
  title: "PERT Calculator - project duration estimation | PMbility",
  description:
    "Calculate expected duration using PERT. Enter optimistic, most likely, and pessimistic time, and the calculator will return E, SD, variance, and three-point estimation.",
  alternates: {
    canonical: "/en/pert",
    languages: {
      pl: "/pl/pert",
      en: "/en/pert"
    }
  }
};

export default function EnglishPertPage() {
  return <PertPage locale="en" />;
}
