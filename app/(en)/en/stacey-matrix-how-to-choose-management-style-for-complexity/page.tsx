import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { StaceyMatrixArticlePage } from "@/components/StaceyMatrixArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/stacey-matrix-how-to-choose-management-style-for-complexity/",languages:{pl:"/pl/macierz-staceya-jak-dobrac-styl-zarzadzania-do-poziomu-zlozonosci/",en:"/en/stacey-matrix-how-to-choose-management-style-for-complexity/"}},
  title: "Stacey Matrix - How to Choose Management Style for Complexity | PMbility",
  description:
    "Learn the Stacey Matrix and how to choose a project approach based on requirement clarity, delivery method, and complexity."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/stacey-matrix-how-to-choose-management-style-for-complexity" title={String(metadata.title)} description={metadata.description || ""}><StaceyMatrixArticlePage locale="en" /></PageContext>;
}
