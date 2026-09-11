import { BatchArticlePage } from "@/components/BatchArticlePage";

export const metadata = {
  title: "Oligopol - rynek pod kontrolą kilku graczy | PMbility",
  description: "Poznaj cechy oligopolu i zobacz, jak niewielka liczba firm wpływa na ceny, konkurencję i strategię."
};

export default function Page() {
  return <BatchArticlePage articleId="oligopoly" locale="pl" />;
}
