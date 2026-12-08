"use client";

import { auth } from "@/auth";
import { Menu, UserIcon } from "lucide-react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "news", label: "News" },
  { href: "news/add", label: "Add News" },
  { href: "video", label: "Video" },
  { href: "magazine", label: "Magazine" },
  { href: "contact", label: "Contact" },
  { href: "about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const { lang } = useParams<{ lang: string }>();
  const [open, setOpen] = useState(false);
  const user = auth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <nav className="container mx-auto flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href={`/${lang}`}
          className="text-lg font-bold tracking-tight text-foreground"
        >
          Logo
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(({ href, label }) => {
            const full = `/${lang}/${href}`;
            const active = pathname === full || pathname.startsWith(full + "/");
            return (
              <li key={href}>
                <Link
                  href={full}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href={`/${lang}/login`}
            className="hidden items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 sm:flex"
          >
            <UserIcon className="h-4 w-4" />
            Login
          </Link>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border lg:hidden">
          <ul className="container mx-auto flex flex-col gap-1 px-4 py-3 sm:px-6">
            {links.map(({ href, label }) => {
              const full = `/${lang}/${href}`;
              const active =
                pathname === full || pathname.startsWith(full + "/");
              return (
                <li key={href}>
                  <Link
                    href={full}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-1 sm:hidden">
              {user?.user ? (
                <Link
                  href={`/${lang}/dashboard`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                >
                  <UserIcon className="h-4 w-4" />
                  {user.name}
                </Link>
              ) : (
                <Link
                  href={`/${lang}/login`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                >
                  <UserIcon className="h-4 w-4" />
                  Login
                </Link>
              )}
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
