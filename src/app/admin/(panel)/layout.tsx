import type { ReactNode } from "react";
import { AdminShell } from "../../../features/admin/components/AdminShell";
import { requerirSesionAdmin } from "../../../server/auth/admin";

export const metadata = { robots: { index: false, follow: false } };

export default async function Layout({ children }: { children: ReactNode }) {
  await requerirSesionAdmin();
  return <AdminShell>{children}</AdminShell>;
}
