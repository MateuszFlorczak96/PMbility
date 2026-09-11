import { ConflictManagementModelsArticlePage } from "@/components/ConflictManagementModelsArticlePage";

export const metadata = {
  title: "Modele zarządzania konfliktem | PMbility",
  description:
    "Poznaj 6 strategii rozwiązywania konfliktów według PMI: konfrontację, kompromis, łagodzenie, przymus, unikanie i współpracę."
};

export default function Page() {
  return <ConflictManagementModelsArticlePage locale="pl" />;
}
