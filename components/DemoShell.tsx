"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { demoNav } from "@/lib/demo-ui";

type DemoShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export default function DemoShell({
  title,
  subtitle,
  children,
}: DemoShellProps) {
  const pathname = usePathname();

  return (
    <div className="relative flex min-h-screen bg-[color:var(--background)] text-stone-100">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(900px_circle_at_18%_8%,rgba(245,158,11,0.11),transparent_55%),radial-gradient(720px_circle_at_92%_0%,rgba(139,92,246,0.10),transparent_58%),radial-gradient(800px_circle_at_55%_85%,rgba(120,113,108,0.12),transparent_55%)]" />

      <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-[color:var(--panel2)] lg:flex lg:flex-col">
        <div className="flex h-16 items-center gap-3 border-b border-white/10 px-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-violet-600 text-base font-bold text-stone-950 shadow-lg shadow-amber-500/15">
            S
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold tracking-tight text-white">
              Control Center for Chaos
            </p>
            <p className="truncate text-[10px] uppercase tracking-[0.25em] text-stone-500">
              Last Run (POC)
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {demoNav.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch
                aria-current={active ? "page" : undefined}
                className={`block cursor-pointer select-none rounded-xl px-4 py-3 text-sm transition ${
                  active
                    ? "bg-amber-500/10 text-stone-50 ring-1 ring-amber-500/25"
                    : "text-stone-300/90 hover:bg-white/5 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium">{item.label}</span>
                  {active && (
                    <span className="text-[10px] uppercase tracking-[0.2em] text-amber-200/90">
                      active
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="rounded-xl border border-white/10 bg-black/20 p-4">
            <p className="text-xs font-semibold text-slate-200">Narrative demo</p>
            <p className="mt-1 text-xs leading-relaxed text-stone-500">
              One run cycle where everything goes wrong — now visible and manageable.
            </p>
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-10 border-b border-white/10 bg-[color:var(--background)]/85 px-4 py-4 backdrop-blur-md sm:px-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-stone-500">
                  Your last run — reimagined
                </p>
                <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {title}
                </h1>
                <p className="mt-2 max-w-3xl text-sm text-stone-300/85">
                  {subtitle}
                </p>
              </div>

              <div className="hidden items-center gap-3 sm:flex">
                <div className="rounded-xl border border-white/10 bg-[color:var(--panel)] px-3 py-2 text-xs text-stone-400">
                  Demo scenario data
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-stone-600 to-stone-800 text-xs font-semibold ring-2 ring-amber-500/25">
                  JD
                </div>
              </div>
            </div>

          <div className="mt-4 flex gap-2 overflow-x-auto lg:hidden">
            {demoNav.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  aria-current={active ? "page" : undefined}
                  className={`cursor-pointer select-none whitespace-nowrap rounded-full px-3 py-1.5 text-xs ${
                    active
                      ? "bg-amber-500/15 text-amber-100 ring-1 ring-amber-500/30"
                      : "bg-white/5 text-stone-400 hover:bg-white/10 hover:text-stone-100"
                  }`}
                >
                  {item.shortLabel}
                </Link>
              );
            })}
          </div>

          <nav
            className="relative z-20 hidden flex-wrap gap-2 border-t border-white/5 pt-3 lg:flex"
            aria-label="Section shortcuts"
          >
            {demoNav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  aria-current={active ? "page" : undefined}
                  className={`cursor-pointer select-none rounded-full px-3 py-1.5 text-xs transition ${
                    active
                      ? "bg-amber-500/15 text-amber-100 ring-1 ring-amber-500/30"
                      : "bg-white/5 text-stone-400 hover:bg-white/10 hover:text-stone-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
