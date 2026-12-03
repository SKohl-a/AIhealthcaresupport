"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Building2, ChevronDown, Megaphone, Menu, Newspaper, ScrollText, Users, X, type LucideIcon } from "lucide-react";
import { isNavGroup, mainNav, primaryCta, type NavGroup } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "./logo";
import { cn } from "@/lib/cn";

const menuIcons: Record<string, LucideIcon> = {
  "/about": Building2,
  "/doctrine": ScrollText,
  "/talent-network": Users,
  "/blog": Newspaper,
  "/press": Megaphone,
};

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const desktopNav = mainNav.filter((item) => isNavGroup(item) || item.href !== "/contact");

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || open
          ? "border-b border-line/80 bg-white/85 shadow-[0_1px_0_rgb(16_28_53/0.02)] backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-white/0",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {desktopNav.map((item) =>
              isNavGroup(item) ? (
                <li key={item.label}>
                  <NavDropdown group={item} pathname={pathname} isActive={isActive} />
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors",
                      isActive(item.href) ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            className={cn(
              "rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors",
              isActive("/contact") ? "text-ink" : "text-muted hover:text-ink",
            )}
          >
            Contact
          </Link>
          <ButtonLink href={primaryCta.href} size="md" arrow>
            {primaryCta.label}
          </ButtonLink>
        </div>

        <button
          type="button"
          className="-mr-2 inline-flex size-10 items-center justify-center rounded-full text-ink hover:bg-surface md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white md:hidden"
      >
        <nav aria-label="Mobile" className="px-5 pt-4 pb-10">
          <ul className="divide-y divide-line">
            {mainNav.map((item) =>
              isNavGroup(item) ? (
                <li key={item.label} className="py-4">
                  <p className="font-mono text-[11.5px] font-medium tracking-[0.14em] text-subtle uppercase">
                    {item.label}
                  </p>
                  <ul className="mt-2">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          aria-current={isActive(child.href) ? "page" : undefined}
                          className={cn(
                            "flex items-center py-2.5 pl-3 text-[16px] font-medium",
                            isActive(child.href) ? "text-brand-700" : "text-ink",
                          )}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-4 text-[17px] font-medium",
                      isActive(item.href) ? "text-brand-700" : "text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <ButtonLink href={primaryCta.href} size="lg" arrow className="mt-6 w-full">
            {primaryCta.label}
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}

/** Desktop dropdown: opens on click or hover, closes on Escape, outside click, focus leaving, or navigation. */
function NavDropdown({
  group,
  pathname,
  isActive,
}: {
  group: NavGroup;
  pathname: string;
  isActive: (href: string) => boolean;
}) {
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelId = useId();

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const groupActive = group.children.some((c) => isActive(c.href));

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        cancelClose();
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        cancelClose();
        closeTimer.current = setTimeout(() => setOpen(false), 160);
      }}
      onBlur={(e) => {
        if (!wrapperRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors",
          groupActive || open ? "text-ink" : "text-muted hover:text-ink",
        )}
      >
        {group.label}
        <ChevronDown
          aria-hidden
          className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {/* Invisible bridge keeps hover alive between the button and the panel. */}
      <div
        id={panelId}
        hidden={!open}
        className="absolute top-full left-1/2 w-[380px] -translate-x-1/2 pt-3"
      >
        <ul className="rounded-2xl border border-line bg-white p-2 shadow-[var(--shadow-float)]">
          {group.children.map((child) => {
            const Icon = menuIcons[child.href];
            const active = isActive(child.href);
            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "group flex items-start gap-3.5 rounded-xl px-3 py-3 transition-colors hover:bg-surface",
                    active && "bg-brand-50/70",
                  )}
                >
                  {Icon && (
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-brand-100 bg-gradient-to-b from-white to-brand-50 text-brand-700 transition-colors group-hover:border-brand-200">
                      <Icon aria-hidden className="size-[17px]" />
                    </span>
                  )}
                  <span>
                    <span className={cn("block text-[14.5px] font-medium", active ? "text-brand-700" : "text-ink")}>
                      {child.label}
                    </span>
                    {child.description && (
                      <span className="mt-0.5 block text-[13px] leading-snug text-muted">{child.description}</span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
