"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

// Goes to the home page and always lands at the very top, from any page and even
// when already on the home page with a #section in the URL.
export function BrandLink({
  className,
  children,
  label,
}: {
  className?: string;
  children: React.ReactNode;
  label: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Link
      href="/"
      className={className}
      aria-label={label}
      onClick={(e) => {
        // Let modified clicks (new tab, etc.) behave like a normal link.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        if (pathname === "/") {
          window.history.replaceState(null, "", "/");
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        router.push("/", { scroll: false });
        // Next restores part of the old scroll offset; pin to the top once the page swaps in.
        requestAnimationFrame(function toTop() {
          if (window.location.pathname !== "/") return requestAnimationFrame(toTop);
          window.scrollTo({ top: 0, behavior: "instant" });
        });
      }}
    >
      {children}
    </Link>
  );
}
