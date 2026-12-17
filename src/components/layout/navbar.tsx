"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { containerClass } from "@/components/shared/container";
import { navCta, navLinks, personalInfo } from "@/content";
import { cn } from "@/lib/utils";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Which nav link's section is in view, or null at the top of the page. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    const ids = ["home", ...navLinks.map((link) => link.href.slice(1))];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active === "#home" ? null : active;
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const go = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    },
    [],
  );

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-300",
        solid
          ? "border-border/60 bg-background/75 shadow-[0_12px_40px_-28px_color-mix(in_oklch,var(--foreground)_40%,transparent)] backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className={cn(containerClass, "flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]")}
      >
        <a
          href="#home"
          onClick={(e) => go(e, "#home")}
          className={cn("group flex items-center gap-3 rounded-full", focusRing)}
        >
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 font-display text-[11px] font-semibold tracking-[0.08em] text-foreground transition-colors group-hover:border-foreground/40"
          >
            WH
          </span>
          <span className="font-display text-[15px] font-medium tracking-tight text-foreground">
            {personalInfo.name}
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => go(e, link.href)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative block rounded-sm py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                      focusRing,
                    )}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-px h-px bg-foreground"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <span aria-hidden className="h-5 w-px bg-border" />

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={navCta.href}
              onClick={(e) => go(e, navCta.href)}
              className={cn(
                "inline-flex h-10 items-center rounded-full bg-foreground px-5 text-sm font-semibold text-background transition-colors hover:bg-foreground/85",
                focusRing,
              )}
            >
              {navCta.name}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/5",
              focusRing,
            )}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="overflow-hidden md:hidden"
          >
            <div className={cn(containerClass, "pb-8 pt-4")}>
              <ul className="border-t border-border/70">
                {navLinks.map((link) => (
                  <li key={link.href} className="border-b border-border/70">
                    <a
                      href={link.href}
                      onClick={(e) => go(e, link.href)}
                      aria-current={active === link.href ? "true" : undefined}
                      className={cn(
                        "block py-4 font-display text-2xl font-light tracking-tight transition-colors",
                        active === link.href
                          ? "text-foreground"
                          : "text-foreground/70 hover:text-foreground",
                        focusRing,
                      )}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={navCta.href}
                onClick={(e) => go(e, navCta.href)}
                className={cn(
                  "mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background",
                  focusRing,
                )}
              >
                {navCta.name}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
