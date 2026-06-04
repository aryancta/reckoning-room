"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Settings } from "lucide-react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Room" },
  { href: "/about", label: "How it works" },
];

export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <Logo />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-tight">
              Reckoning Room
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Red-team your idea
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary",
                pathname === item.href
                  ? "text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
          <Link
            href="/settings"
            title="Settings"
            aria-label="Settings"
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-secondary",
              pathname === "/settings"
                ? "text-foreground"
                : "text-muted-foreground"
            )}
          >
            <Settings className="h-5 w-5" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
