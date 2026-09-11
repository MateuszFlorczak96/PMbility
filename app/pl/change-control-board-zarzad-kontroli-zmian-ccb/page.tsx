import { BatchArticlePage } from "@/components/BatchArticlePage";

export const metadata = {
  title: "Change Control Board CCB - zarząd kontroli zmian | PMbility",
  description: "Dowiedz się, jak CCB ocenia i zatwierdza zmiany w projekcie, chroniąc zakres, czas i budżet."
};

export default function Page() {
  return <BatchArticlePage articleId="ccb" locale="pl" />;
}
