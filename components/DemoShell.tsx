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
    <div className="flex min-h-screen bg-[#070a10] text-slate-100">
      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0c1018] lg:flex lg:flex-col">
        <div className="flex h-16 items-center gap-2 border-b border-white/10 px-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 text-lg font-bold text-slate-950 shadow-lg shadow-cyan-500/20">
            S
          </span>
          <div>
            <p className="text-sm font-semibold tracking-tight">Synapse SCM</p>
            <p className="text-[10px] uppercase tracking-widest text-slate-500">
              Demo Workspace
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
                className={`block cursor-pointer select-none rounded-lg px-3 py-2.5 text-sm transition ${
                  active
                    ? "bg-white/10 text-white shadow-inner ring-1 ring-white/10"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4 text-xs text-slate-500">
          <p className="font-medium text-slate-400">Client demo mode</p>
          <p className="mt-1 leading-relaxed">
            Clickable mock experience with realistic operations, risk, and email
            workflows.
          </p>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-10 border-b border-white/10 bg-[#070a10]/90 px-4 py-4 backdrop-blur-md sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Supply Chain Intelligence Platform
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
                {title}
              </h1>
              <p className="mt-1 max-w-3xl text-sm text-slate-400">
                {subtitle}
              </p>
            </div>

            <div className="hidden items-center gap-3 sm:flex">
              <div className="rounded-lg border border-white/10 bg-[#0c1018] px-3 py-2 text-xs text-slate-400">
                Live demo data
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-slate-600 to-slate-800 text-xs font-semibold ring-2 ring-cyan-500/30">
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
                      ? "bg-cyan-500/20 text-cyan-100 ring-1 ring-cyan-500/30"
                      : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200"
                  }`}
                >
                  {item.shortLabel}
                </Link>
              );
            })}
          </div>

          <nav
            className="relative z-20 mt-3 hidden flex-wrap gap-2 border-t border-white/5 pt-3 lg:flex"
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
                      ? "bg-cyan-500/20 text-cyan-100 ring-1 ring-cyan-500/30"
                      : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
