"use client";

import { usePathname } from "next/navigation";

interface PublicChromeProps {
  children: React.ReactNode;
}

/**
 * Hides public storefront chrome (WelcomeLoader, Navbar, Footer, FloatingActionDock)
 * when rendering /admin/* routes so the admin dashboard stays clean and isolated.
 */
export default function PublicChrome({ children }: PublicChromeProps) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }
  return <>{children}</>;
}
