"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { Briefcase, FolderKanban, Home, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const ReactLenis = dynamic(
  () => import("lenis/react").then((mod) => mod.ReactLenis),
  { ssr: false },
);

const NAV_ITEMS = [
  { id: "hero", href: "/", label: "Home", icon: Home },
  { id: "work", href: "/#work", label: "Work", icon: Briefcase },
  { id: "projects", href: "/#projects", label: "Projects", icon: FolderKanban },
  { id: "connect", href: "/#connect", label: "Connect", icon: Send },
] as const;

function Footer({ version }: { version?: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer>
      <div className="mx-auto w-full max-w-3xl px-5 pb-28 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-xs text-ink-faint">
          <p>
            Amin Zare <span className="sr-only">(aminzare)</span> ·{" "}
            <Link href="/" className="hover:text-ink">
              aminzare.ir
            </Link>
          </p>
          <nav aria-label="Footer" className="sr-only">
            <Link href="/about">About</Link>
            <Link href="/projects/selka">Selka</Link>
            <Link href="/projects/vlonefarsi">Vlonefarsi</Link>
            <Link href="/projects/webha">Webha</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
          {version && (
            <span dir="ltr" className="text-[11px]">
              v{version}
            </span>
          )}
        </div>
      </div>
      <ReactLenis root />
      <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 flex justify-center px-4 pb-6 pt-3">
        <nav
          aria-label="Primary"
          dir="ltr"
          className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/75 bg-white/72 p-1.5 backdrop-blur-2xl backdrop-saturate-180 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(255,255,255,0.45),0_0_0_1px_rgba(10,10,10,0.06),0_12px_36px_rgba(10,10,10,0.14)]"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isHighlighted = item.id === "connect";
            const href =
              item.id === "hero" ? "/" : isHome ? `#${item.id}` : item.href;
            return (
              <Link
                key={item.id}
                href={href}
                aria-label={item.label}
                className={cn(
                  "flex h-11 items-center rounded-full px-3.5 text-sm transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] active:scale-95",
                  isHighlighted
                    ? "bg-dark px-4.5 font-bold text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_4px_14px_rgba(10,10,10,0.28)]"
                    : "font-medium text-ink-muted hover:text-ink",
                )}
              >
                <Icon className="size-[19px] shrink-0" />
                {isHighlighted && (
                  <span className="ml-2 whitespace-nowrap font-display tracking-[-0.02em]">
                    {item.label}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
