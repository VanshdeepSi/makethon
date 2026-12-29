"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Mobile-only (< 768px) quick-return pixel pill placed at the top-left of subpage heroes.
export function MobileBackHome() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <Link href="/" className="mobile-back-home" scroll={true}>
      <span aria-hidden="true">←</span>
      <span>Back to home</span>
    </Link>
  );
}
