import { RecuperarPage } from "../../../../features/caja/pages/RecuperarPage";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ enviada?: string }>;
}) {
  const { enviada } = await searchParams;
  return <RecuperarPage enviada={enviada === "1"} />;
}