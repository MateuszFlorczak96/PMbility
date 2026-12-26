import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { StakeholderCubeArticlePage } from "@/components/StakeholderCubeArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/stakeholder-cube-effective-engagement-management/",languages:{pl:"/pl/macierz-interesariuszy-stakeholder-cube-skuteczne-zarzadzanie-zaangazowaniem/",en:"/en/stakeholder-cube-effective-engagement-management/"}},
  title: "Stakeholder Cube - Effective Engagement Management | PMbility",
  description:
    "Learn the Stakeholder Cube and how to classify stakeholders by power, interest, and attitude."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/stakeholder-cube-effective-engagement-management" title={String(metadata.title)} description={metadata.description || ""}><StakeholderCubeArticlePage locale="en" /></PageContext>;
}
