import { RestablecerPage } from "../../../features/comensal/pages/RestablecerPage";

export const metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

type PageProps = {
  searchParams: Promise<{ token?: string | string[]; error?: string | string[] }>;
};

export default async function Page({ searchParams }: PageProps) {
  const parametros = await searchParams;
  const token = !parametros.error && typeof parametros.token === "string"
    ? parametros.token
    : undefined;

  return <RestablecerPage token={token} />;
}
