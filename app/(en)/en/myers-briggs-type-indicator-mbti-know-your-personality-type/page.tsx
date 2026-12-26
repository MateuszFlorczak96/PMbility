import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { MbtiArticlePage } from "@/components/MbtiArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/myers-briggs-type-indicator-mbti-know-your-personality-type/",languages:{pl:"/pl/myers-briggs-type-indicator-mbti-poznaj-swoj-typ-osobowosci/",en:"/en/myers-briggs-type-indicator-mbti-know-your-personality-type/"}},
  title: "Myers-Briggs Type Indicator (MBTI®) - Know Your Personality Type | PMbility",
  description:
    "Learn 16 MBTI® personality types and four preference dimensions. See how to use MBTI® in teamwork and project management."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/myers-briggs-type-indicator-mbti-know-your-personality-type" title={String(metadata.title)} description={metadata.description || ""}><MbtiArticlePage locale="en" /></PageContext>;
}
