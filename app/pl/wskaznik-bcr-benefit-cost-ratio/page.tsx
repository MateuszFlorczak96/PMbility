import { BcrArticlePage } from "@/components/BcrArticlePage";

export const metadata = {
  title: "BCR - Benefit-Cost Ratio | PMbility",
  description:
    "Dowiedz się, czym jest wskaźnik BCR, jak obliczyć relację korzyści do kosztów oraz jak interpretować wynik."
};

export default function Page() {
  return <BcrArticlePage locale="pl" />;
}
