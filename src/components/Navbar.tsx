"use client";

import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RESTAURANT_DATA, whatsappLink } from "@/config/restaurantData";

const NAV_LINKS = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#menu", label: "Menú" },
  { href: "#horarios", label: "Horarios" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solid
          ? "bg-cream/95 shadow-[0_1px_0_0_var(--border)] backdrop-blur-sm"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo tone={solid ? "light" : "dark"} />

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "font-sans text-sm font-medium tracking-wide transition-colors",
                solid
                  ? "text-charcoal/80 hover:text-gold-bright"
                  : "text-cream/85 hover:text-gold-bright",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${RESTAURANT_DATA.phone.replace(/[^+\d]/g, "")}`}
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-medium transition-colors",
              solid
                ? "text-charcoal/80 hover:text-gold-bright"
                : "text-cream/85 hover:text-gold-bright",
            )}
          >
            <Phone className="size-3.5" strokeWidth={1.75} />
            {RESTAURANT_DATA.phone}
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-9 gap-1.5 rounded-full bg-gold px-5 text-ink hover:bg-gold-bright",
            )}
          >
            <WhatsAppIcon className="size-4" />
            Reservar
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className={cn(
            "inline-flex size-9 items-center justify-center rounded-full transition-colors md:hidden",
            solid ? "text-charcoal" : "text-cream",
          )}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        className={cn(
          "grid overflow-hidden bg-cream transition-[grid-template-rows] duration-300 md:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <nav className="flex flex-col gap-1 border-t border-border px-5 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2.5 text-sm font-medium text-charcoal/85 hover:bg-cream-soft hover:text-gold-bright"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "default" }),
                "mt-2 h-10 gap-2 rounded-full bg-gold text-ink hover:bg-gold-bright",
              )}
            >
              <WhatsAppIcon className="size-4" />
              Reservar por WhatsApp
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
