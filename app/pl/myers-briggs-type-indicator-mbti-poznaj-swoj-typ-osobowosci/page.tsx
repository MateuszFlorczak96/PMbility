import { MbtiArticlePage } from "@/components/MbtiArticlePage";

export const metadata = {
  title: "Myers-Briggs Type Indicator (MBTI®) - poznaj swój typ osobowości | PMbility",
  description:
    "Poznaj 16 typów osobowości MBTI® i cztery wymiary preferencji. Sprawdź, jak wykorzystać MBTI® w pracy zespołowej i zarządzaniu projektami."
};

export default function Page() {
  return <MbtiArticlePage locale="pl" />;
}
