import { FormularioRecuperacion } from "../../../../features/personal/FormularioRecuperacion";

export default async function Page({ searchParams }: { searchParams: Promise<{ enviada?: string }> }) {
  const { enviada } = await searchParams;
  return <FormularioRecuperacion cargo="COCINA" enviada={enviada === "1"} />;
}
