"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, person } from "@/content/site";
import { cx } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Name, four pages, the résumé, and the theme. Not sticky and no menu: on a
 * phone the links take a second row, so every page is one tap away at every
 * width and nothing is hidden behind a button.
 */
export function Header() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="no-print">
      <div className="page flex flex-wrap items-center gap-x-5 gap-y-1 pt-5 sm:flex-nowrap sm:pt-8">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="mr-auto py-1.5 text-[0.9375rem] font-semibold tracking-[-0.01em]"
        >
          {person.name}
        </Link>

        <nav
          aria-label="Main"
          className="order-last -ml-2 w-full sm:order-none sm:ml-0 sm:w-auto"
        >
          <ul className="flex items-center">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "block rounded-md px-2 py-1.5 text-sm transition-colors",
                      active ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <Link
            href="/resume"
            aria-current={isActive("/resume") ? "page" : undefined}
            className="inline-flex h-8 items-center rounded-md border border-rule-strong px-3 text-sm font-medium transition-colors hover:bg-subtle"
          >
            Résumé
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
