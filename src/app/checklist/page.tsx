import { ChecklistPageClient } from "./ChecklistPageClient";
import { getChecklistCategories } from "@/lib/repositories";
import { SectionTitle } from "@/components/layout/SectionTitle";

export default function ChecklistPage() {
  const categories = getChecklistCategories();
  return (
    <div className="space-y-6">
      <SectionTitle
        title="Checklist por categorias"
        description="Escolha uma opção por categoria. Copie os comandos e instale no Windows."
      />
      <ChecklistPageClient categories={categories} />
    </div>
  );
}
