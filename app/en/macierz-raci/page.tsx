import type { Metadata } from "next";
import { RaciPage } from "../../../components/RaciPage";

export const metadata: Metadata = {
  title: "RACI Matrix - project roles and responsibilities | PMbility",
  description:
    "Create a RACI matrix online. Define Responsible, Accountable, Consulted, and Informed roles, validate the matrix, and generate an XLS file.",
  alternates: {
    canonical: "/en/macierz-raci",
    languages: {
      pl: "/pl/macierz-raci",
      en: "/en/macierz-raci"
    }
  }
};

export default function EnglishRaciPage() {
  return <RaciPage locale="en" />;
}
