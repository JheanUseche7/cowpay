import type { ReactNode } from "react";
import { ComensalHeader } from "../../../features/comensal/components/ComensalHeader";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <ComensalHeader />
      {children}
    </>
  );
}
