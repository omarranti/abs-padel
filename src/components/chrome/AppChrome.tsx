"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { cn } from "@/lib/cn";
import { navItems, Icons } from "./icons";
import { useT } from "@/stores/locale";
import { useLocaleStore } from "@/stores/locale";
import { useSession } from "@/stores/session";
import { Avatar } from "@/components/ui/Misc";
import { Toaster } from "@/components/ui/Toaster";
import { AmbientCourt } from "./AmbientCourt";

function Logo() {
  return (
    <Link href="/home" className="flex items-center gap-2.5">
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-teal/15">
        <span className="absolute inset-0 rounded-xl animate-[floodlight_2.7s_ease-in-out_infinite] bg-teal/10" />
        <span className="font-[family-name:var(--font-display)] text-sm font-bold text-teal">AP</span>
      </span>
      <span className="font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-tight">ABS Padel</span>
    </Link>
  );
}

function LocaleToggle() {
  const toggle = useLocaleStore((s) => s.toggle);
  const { locale } = useT();
  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs font-medium hover:bg-white/10"
      aria-label="Toggle language"
    >
      <Icons.globe className="h-4 w-4" />
      {locale === "en" ? "العربية" : "EN"}
    </button>
  );
}

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t } = useT();
  const { session, signInAs } = useSession();

  // Ensure a demo session (persona) exists.
  useEffect(() => {
    if (!session) signInAs("player");
  }, [session, signInAs]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-7xl">
      <AmbientCourt />
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-1 border-e border-line/60 px-4 py-6 md:flex">
        <div className="px-2 pb-6"><Logo /></div>
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                  isActive(item.href) ? "bg-teal/12 text-teal" : "text-muted hover:bg-white/5 hover:text-text",
                )}
              >
                <Icon className="h-5 w-5" />
                {t(item.key)}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-3 px-1">
          <LocaleToggle />
          {session && (
            <Link href="/profile" className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-white/5">
              <Avatar src={session.player.avatarUrl} alt={session.player.name} size={36} />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{session.player.name}</p>
                <p className="truncate text-xs text-muted tabular">{session.player.rankingPoints} pts</p>
              </div>
            </Link>
          )}
        </div>
      </aside>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line/60 bg-bg/80 px-4 py-3 backdrop-blur md:hidden">
          <Logo />
          <div className="flex items-center gap-2">
            <LocaleToggle />
            <Link href="/notifications" aria-label="Notifications" className="grid h-9 w-9 place-items-center rounded-full glass">
              <Icons.bell className="h-5 w-5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 px-4 pb-28 pt-5 md:px-8 md:pb-12 md:pt-8">{children}</main>
      </div>

      {/* Mobile bottom tab bar */}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 gap-1 border-t border-line/60 bg-bg/90 px-2 py-2 backdrop-blur md:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg py-1.5 text-[10px] font-medium transition-colors",
                isActive(item.href) ? "text-teal" : "text-faint",
              )}
            >
              <Icon className="h-5 w-5" />
              {t(item.key)}
            </Link>
          );
        })}
      </nav>

      <Toaster />
    </div>
  );
}
