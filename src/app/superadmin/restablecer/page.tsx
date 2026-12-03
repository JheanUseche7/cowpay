import Link from "next/link";
import { RestablecerPage } from "../../../features/superadmin/pages/RestablecerPage";

type PageProps = {
  searchParams: Promise<{
    token?: string | string[];
    error?: string | string[];
  }>;
};

export default async function Page({ searchParams }: PageProps) {
  const { token, error } = await searchParams;

  if (error || typeof token !== "string" || !token) {
    return (
      <main>
        <p>El enlace es inválido o ya venció.</p>
        <Link href="/superadmin/recuperar">Pedir otro enlace</Link>
      </main>
    );
  }

  return <RestablecerPage token={token} />;
}
