import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Admin Console | Ayurco Pharma",
    template: "%s | Ayurco Admin",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
