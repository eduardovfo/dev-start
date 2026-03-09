import { PassoAPassoClient } from "./PassoAPassoClient";
import { getSteps } from "@/lib/repositories";
import { SectionTitle } from "@/components/layout/SectionTitle";

export default function PassoAPassoPage() {
  const steps = getSteps();
  return (
    <div className="space-y-6">
      <SectionTitle
        title="Passo a passo"
        description="Siga a ordem das etapas para configurar o ambiente e rodar o projeto."
      />
      <PassoAPassoClient steps={steps} />
    </div>
  );
}
