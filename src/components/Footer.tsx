import { Phone, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { Logo } from "@/components/Logo";
import { RESTAURANT_DATA } from "@/config/restaurantData";

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-ink">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <Logo tone="dark" />
            <p className="mt-4 max-w-[26ch] text-sm leading-relaxed text-cream/60">
              {RESTAURANT_DATA.tagline}.
            </p>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold-bright">
              Contacto
            </h4>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-cream/70">
              <li>
                <a
                  href={`tel:${RESTAURANT_DATA.phone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold-bright"
                >
                  <Phone className="size-3.5 text-gold" strokeWidth={1.5} />
                  {RESTAURANT_DATA.phone}
                </a>
              </li>
              <li>
                <a
                  href={RESTAURANT_DATA.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold-bright"
                >
                  <InstagramIcon className="size-3.5 text-gold" strokeWidth={1.5} />
                  Instagram
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-gold" strokeWidth={1.5} />
                {RESTAURANT_DATA.address}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold-bright">
              Horarios
            </h4>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-cream/70">
              <li>{RESTAURANT_DATA.hours.weekdays}</li>
              <li>{RESTAURANT_DATA.hours.sunday}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-cream/10 pt-6 text-center text-xs text-cream/40">
          © {new Date().getFullYear()} {RESTAURANT_DATA.name}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
