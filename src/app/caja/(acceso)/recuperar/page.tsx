import { RecuperarPage } from "../../../../features/caja/pages/RecuperarPage";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ enviada?: string; error?: string }>;
}) {
  const { enviada, error } = await searchParams;
  return <RecuperarPage enviada={enviada === "1"} error={error} />;
}
