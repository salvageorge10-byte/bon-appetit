import { ChevronDown } from "lucide-react";
import { SignatureSeal } from "@/components/SignatureSeal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RESTAURANT_DATA, whatsappLink } from "@/config/restaurantData";

export function Hero() {
  return (
    <section
      id="inicio"
      className="bg-grain relative flex min-h-[100svh] flex-col overflow-hidden bg-ink px-5 sm:px-8"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-10 pt-16">
        <div className="flex flex-col items-start gap-6 text-left">
          <SignatureSeal />

          <span className="font-sans text-xs font-semibold uppercase tracking-[0.35em] text-gold-bright">
            Cocina de barrio · Gonnet
          </span>

          <h1 className="text-balance font-display text-6xl leading-[1.02] text-cream sm:text-7xl md:text-[7.5rem]">
            Bon <em className="text-gold not-italic">Appétit</em>
          </h1>

          <p className="max-w-md text-pretty font-display text-xl italic text-cream/75 sm:text-2xl">
            {RESTAURANT_DATA.tagline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-11 gap-2 rounded-md bg-gold px-7 text-sm tracking-wide text-ink hover:bg-gold-bright",
              )}
            >
              <WhatsAppIcon className="size-4" />
              Reservar por WhatsApp
            </a>
            <a
              href="#menu"
              className="text-sm font-medium tracking-wide text-cream/80 underline-offset-4 transition-colors hover:text-gold-bright hover:underline"
            >
              Ver el menú →
            </a>
          </div>
        </div>
      </div>

      <a
        href="#nosotros"
        aria-label="Descubrí más"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce text-cream/40 transition-colors hover:text-gold-bright motion-reduce:animate-none"
      >
        <ChevronDown className="size-5" strokeWidth={1.5} />
      </a>
    </section>
  );
}
