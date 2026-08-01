import { Clock3, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { SignatureSeal } from "@/components/SignatureSeal";
import { RESTAURANT_DATA } from "@/config/restaurantData";

function splitHours(text: string) {
  const [day, times] = text.split(":").length > 1
    ? [text.split(":")[0], text.slice(text.indexOf(":") + 1).trim()]
    : [text, ""];
  return { day: day.trim(), times: times.split("|").map((t) => t.trim()) };
}

export function HoursLocation() {
  const weekdays = splitHours(RESTAURANT_DATA.hours.weekdays);
  const sunday = splitHours(RESTAURANT_DATA.hours.sunday);
  const mapQuery = encodeURIComponent(RESTAURANT_DATA.address);
  const mapSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  const mapLink = `https://www.google.com/maps?q=${mapQuery}`;

  return (
    <section id="horarios" className="scroll-mt-16 bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-xl text-center">
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-gold-bright">
            Horarios & ubicación
          </span>
          <h2 className="mt-4 text-balance font-display text-4xl text-cream sm:text-5xl">
            Te esperamos
          </h2>
          <SignatureSeal className="mx-auto mt-5" />
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6 rounded-2xl border border-cream/10 bg-cream/[0.04] p-8">
            <div className="flex items-center gap-3">
              <Clock3 className="size-5 text-gold" strokeWidth={1.5} />
              <h3 className="font-display text-xl text-cream">Horarios</h3>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-gold-bright">
                  {weekdays.day}
                </p>
                <ul className="mt-2 flex flex-col gap-1">
                  {weekdays.times.map((t) => (
                    <li key={t} className="text-cream/75">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-gold-bright">
                  {sunday.day}
                </p>
                <ul className="mt-2 flex flex-col gap-1">
                  {sunday.times.map((t) => (
                    <li key={t} className="text-cream/75">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-2 flex flex-col gap-3 border-t border-cream/10 pt-6">
              <a
                href={`tel:${RESTAURANT_DATA.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-3 text-cream/85 transition-colors hover:text-gold-bright"
              >
                <Phone className="size-4 text-gold" strokeWidth={1.5} />
                {RESTAURANT_DATA.phone}
              </a>
              <a
                href={RESTAURANT_DATA.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-cream/85 transition-colors hover:text-gold-bright"
              >
                <InstagramIcon className="size-4 text-gold" strokeWidth={1.5} />
                @{RESTAURANT_DATA.social.instagram.split("/").filter(Boolean).pop()}
              </a>
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-3 text-cream/85 transition-colors hover:text-gold-bright"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} />
                {RESTAURANT_DATA.address}
              </a>
            </div>
          </div>

          <div className="h-[400px] overflow-hidden rounded-2xl border border-cream/10 lg:h-auto">
            <iframe
              src={mapSrc}
              title={`Ubicación de ${RESTAURANT_DATA.name}`}
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-full w-full grayscale-[15%] contrast-[1.05]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
