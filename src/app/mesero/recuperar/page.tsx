import { FormularioRecuperacion } from "../../../features/personal/FormularioRecuperacion";

export default async function Page({ searchParams }: { searchParams: Promise<{ enviada?: string; error?: string }> }) {
  const { enviada, error } = await searchParams;
  return <FormularioRecuperacion cargo="MESERO" enviada={enviada === "1"} error={error} />;
}
