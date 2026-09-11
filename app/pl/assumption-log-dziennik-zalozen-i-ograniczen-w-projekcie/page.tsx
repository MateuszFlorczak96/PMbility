import { BatchArticlePage } from "@/components/BatchArticlePage";

export const metadata = {
  title: "Assumption Log - dziennik założeń i ograniczeń | PMbility",
  description: "Dowiedz się, jak prowadzić Assumption Log i kontrolować założenia, ograniczenia oraz niepewności projektu."
};

export default function Page() {
  return <BatchArticlePage articleId="assumptionLog" locale="pl" />;
}
