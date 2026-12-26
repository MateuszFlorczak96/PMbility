import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { PinkMotivationArticlePage } from "@/components/PinkMotivationArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/daniel-pink-intrinsic-motivation-in-project-management/",languages:{pl:"/pl/motywacja-wewnetrzna-wg-daniela-pinka-w-zarzadzaniu-projektami-pmi/",en:"/en/daniel-pink-intrinsic-motivation-in-project-management/"}},
  title: "Daniel Pink's Intrinsic Motivation in Project Management | PMbility",
  description:
    "Learn Daniel Pink's three pillars of intrinsic motivation: autonomy, mastery, and purpose in project management."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/daniel-pink-intrinsic-motivation-in-project-management" title={String(metadata.title)} description={metadata.description || ""}><PinkMotivationArticlePage locale="en" /></PageContext>;
}
