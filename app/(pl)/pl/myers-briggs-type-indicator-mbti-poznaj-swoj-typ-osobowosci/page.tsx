import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { MbtiArticlePage } from "@/components/MbtiArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/myers-briggs-type-indicator-mbti-poznaj-swoj-typ-osobowosci/",languages:{pl:"/pl/myers-briggs-type-indicator-mbti-poznaj-swoj-typ-osobowosci/",en:"/en/myers-briggs-type-indicator-mbti-know-your-personality-type/"}},
  title: "Myers-Briggs Type Indicator (MBTI®) - poznaj swój typ osobowości | PMbility",
  description:
    "Poznaj 16 typów osobowości MBTI® i cztery wymiary preferencji. Sprawdź, jak wykorzystać MBTI® w pracy zespołowej i zarządzaniu projektami."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/myers-briggs-type-indicator-mbti-poznaj-swoj-typ-osobowosci" title={String(metadata.title)} description={metadata.description || ""}><MbtiArticlePage locale="pl" /></PageContext>;
}
