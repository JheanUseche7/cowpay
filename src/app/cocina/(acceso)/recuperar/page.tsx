import { RecuperarPage } from "../../../../features/cocina/pages/RecuperarPage";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ enviada?: string }>;
}) {
  const { enviada } = await searchParams;
  return <RecuperarPage enviada={enviada === "1"} />;
}