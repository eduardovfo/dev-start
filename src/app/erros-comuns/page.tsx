import { getCommonErrors } from "@/lib/repositories";
import { SectionTitle } from "@/components/layout/SectionTitle";
import { ErrosComunsClient } from "./ErrosComunsClient";

export default function ErrosComunsPage() {
  const errors = getCommonErrors();
  return (
    <div className="space-y-6">
      <SectionTitle
        title="Erros comuns"
        description="Problemas frequentes no onboarding e como resolver. Use a busca ou o filtro por categoria para encontrar rápido."
      />
      <ErrosComunsClient errors={errors} />
    </div>
  );
}
