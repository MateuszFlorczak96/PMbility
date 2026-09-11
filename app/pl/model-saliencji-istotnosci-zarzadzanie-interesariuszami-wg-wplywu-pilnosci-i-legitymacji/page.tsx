import { SalienceModelArticlePage } from "@/components/SalienceModelArticlePage";

export const metadata = {
  title: "Model saliencji - zarządzanie interesariuszami wg wpływu, pilności i legitymacji | PMbility",
  description:
    "Poznaj model saliencji interesariuszy i klasyfikację według władzy, pilności oraz legitymacji."
};

export default function Page() {
  return <SalienceModelArticlePage locale="pl" />;
}
