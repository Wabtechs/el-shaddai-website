import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard - EL-SHADDAI",
  description: "Tableau de bord d'administration EL-SHADDAI",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
