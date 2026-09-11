import { BatchArticlePage } from "@/components/BatchArticlePage";

export const metadata = {
  title: "Analiza SWOT - ocena strategiczna projektu i organizacji | PMbility",
  description: "Poznaj analizę SWOT i sprawdź, jak uporządkować mocne strony, słabości, szanse oraz zagrożenia."
};

export default function Page() {
  return <BatchArticlePage articleId="swot" locale="pl" />;
}
