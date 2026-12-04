import type { ReactNode } from "react";
import { SuperadminHeader } from "../../../features/superadmin/components/SuperadminHeader";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authSuperAdmin } from "../../../server/auth/superadmin";
import styles from "../../../features/superadmin/styles/SuperadminLayout.module.css";

export const metadata = { robots: { index: false, follow: false } };

type LayoutProps = { children: ReactNode };

export default async function Layout({ children }: LayoutProps) {
  const session = await authSuperAdmin.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    redirect("/superadmin/login");
  }
  return (
    <div className={styles.shell}>
      <SuperadminHeader nombre="Jhean Carlos" />
      <div className={styles.main}>{children}</div>
    </div>
  );
}
