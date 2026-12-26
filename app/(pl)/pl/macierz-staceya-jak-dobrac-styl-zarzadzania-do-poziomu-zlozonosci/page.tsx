import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { StaceyMatrixArticlePage } from "@/components/StaceyMatrixArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/macierz-staceya-jak-dobrac-styl-zarzadzania-do-poziomu-zlozonosci/",languages:{pl:"/pl/macierz-staceya-jak-dobrac-styl-zarzadzania-do-poziomu-zlozonosci/",en:"/en/stacey-matrix-how-to-choose-management-style-for-complexity/"}},
  title: "Macierz Staceya - jak dobrać styl zarządzania do poziomu złożoności? | PMbility",
  description:
    "Poznaj Macierz Staceya i sprawdź, jak dobrać podejście projektowe do jasności wymagań, sposobu realizacji i poziomu złożoności."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/macierz-staceya-jak-dobrac-styl-zarzadzania-do-poziomu-zlozonosci" title={String(metadata.title)} description={metadata.description || ""}><StaceyMatrixArticlePage locale="pl" /></PageContext>;
}
