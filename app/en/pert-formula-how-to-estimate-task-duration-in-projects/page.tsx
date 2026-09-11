import type { Metadata } from "next";
import { PertArticlePage } from "../../../components/PertArticlePage";

export const metadata: Metadata = {
  title: "PERT formula - how to estimate task duration | PMbility",
  description:
    "Learn what PERT is and how to use it in projects. Explore formulas for expected time, variance, and standard deviation.",
  alternates: {
    canonical: "/en/pert-formula-how-to-estimate-task-duration-in-projects",
    languages: {
      pl: "/pl/formula-pert-jak-precyzyjnie-szacowac-czas-trwania-zadan-w-projekcie",
      en: "/en/pert-formula-how-to-estimate-task-duration-in-projects"
    }
  }
};

export default function EnglishPertArticlePage() {
  return <PertArticlePage locale="en" />;
}
