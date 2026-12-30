"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { BrandMark } from "@/components/ui/BrandMark";

const PRIMARY = [
  { href: "/", key: "home" as const },
  { href: "/releases", key: "releases" as const },
  { href: "/artists/shortlord", key: "artist" as const },
  { href: "/videos", key: "videos" as const },
  { href: "/blog", key: "blog" as const },
  { href: "/roots", key: "roots" as const },
  { href: "/about", key: "label" as const },
  { href: "/demo", key: "demo" as const },
];

const MORE = [{ href: "/features", key: "features" as const }];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  // On the home page the hero carries the logo; show the small one once scrolled.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight / 3);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const hideLogo = pathname === "/" && !scrolled;

  const linkClass = (active: boolean) =>
    `inline-flex min-h-11 items-center px-1 font-mono text-[13px] transition-colors duration-fast ${
      active ? "text-accent" : "text-white/55 hover:text-accent"
    }`;

  const closeMenus = () => {
    setOpen(false);
    setMoreOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-nav border-b border-cream/10 bg-background/90 backdrop-blur-md">
      <nav className="flex h-[4.25rem] items-center justify-between gap-3 px-5 md:px-10">
        <div
          className={`transition-[opacity,visibility] duration-300 ${hideLogo ? "invisible opacity-0" : "opacity-100"}`}
        >
          <BrandMark size="nav" href="/" />
        </div>

        <ul className="hidden items-center gap-5 lg:flex">
          {PRIMARY.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={linkClass(isActive(pathname, link.href))}
              >
                {t(link.key)}
              </Link>
            </li>
          ))}
          <li className="relative">
            <button
              type="button"
              className={linkClass(
                MORE.some((l) => isActive(pathname, l.href)),
              )}
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((v) => !v)}
            >
              {t("more")}
            </button>
            {moreOpen ? (
              <ul className="absolute right-0 top-full mt-2 min-w-[10rem] border-2 border-white/10 bg-background py-1 shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
                {MORE.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenus}
                      className={`block px-4 py-3 font-mono text-[13px] transition-colors hover:bg-surface2 hover:text-accent ${
                        isActive(pathname, link.href)
                          ? "text-accent"
                          : "text-white/70"
                      }`}
                    >
                      {t(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        </ul>

        <div className="flex items-center gap-3 sm:gap-4">
          <LanguageSwitcher />
          <button
            type="button"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`block h-[2px] w-[18px] bg-white transition-transform duration-fast ${open ? "translate-y-[5px] rotate-45" : ""}`}
            />
            <span
              className={`block h-[2px] w-[18px] bg-white transition-transform duration-fast ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-[2px] w-[18px] bg-white transition-transform duration-fast ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      {open ? (
        <ul className="border-t-2 border-white/[0.08] bg-background px-5 py-2 lg:hidden">
          {[...PRIMARY, ...MORE].map((link) => (
            <li key={link.href} className="border-b border-white/[0.06]">
              <Link
                href={link.href}
                onClick={closeMenus}
                className={`flex min-h-12 items-center font-mono text-sm ${
                  isActive(pathname, link.href)
                    ? "text-accent"
                    : "text-white/85"
                }`}
              >
                {t(link.key)}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}
