import { SignatureSeal } from "@/components/SignatureSeal";
import { MENU_ITEMS, formatPrice, type MenuItem } from "@/config/menuData";

function ItemBadge({ children }: { children: string }) {
  return (
    <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gold-bright">
      {children}
    </span>
  );
}

function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <li>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
        <span className="text-balance font-display text-lg leading-snug text-cream">
          {item.name}
        </span>
        {item.badge && <ItemBadge>{item.badge}</ItemBadge>}
        <span
          aria-hidden
          className="h-px min-w-6 flex-1 self-end border-b border-dotted border-cream/20"
        />
        <span className="shrink-0 font-sans text-base font-semibold text-gold-bright">
          {formatPrice(item)}
        </span>
      </div>
      {item.description && (
        <p className="mt-1.5 text-pretty text-sm leading-relaxed text-cream/55">
          {item.description}
        </p>
      )}
      {item.options && (
        <p className="mt-2 text-xs leading-relaxed text-cream/40">
          {item.options.join(" · ")}
        </p>
      )}
    </li>
  );
}

export function MenuHighlights() {
  return (
    <section id="menu" className="scroll-mt-16 bg-ink py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-xl text-center">
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.35em] text-gold-bright">
            La carta
          </span>
          <h2 className="mt-4 text-balance font-display text-5xl text-cream sm:text-6xl">
            Menú
          </h2>
          <SignatureSeal className="mx-auto mt-6" />
        </div>

        <nav
          aria-label="Categorías del menú"
          className="mt-14 flex snap-x gap-2.5 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible"
        >
          {MENU_ITEMS.map(({ id, category, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              className="inline-flex shrink-0 snap-start items-center gap-2 rounded-full border border-cream/15 px-4 py-2 text-xs font-medium tracking-wide text-cream/70 transition-colors hover:border-gold/50 hover:text-gold-bright"
            >
              <Icon className="size-3.5" strokeWidth={1.5} />
              {category}
            </a>
          ))}
        </nav>

        <div className="mt-16 flex flex-col gap-16">
          {MENU_ITEMS.map((group) => {
            const Icon = group.icon;
            const flat = group.subsections.length === 1;

            return (
              <div key={group.id} id={group.id} className="scroll-mt-24">
                <div className="mb-8 flex flex-col items-center gap-2 text-center">
                  <Icon className="size-6 text-gold" strokeWidth={1.5} />
                  <h3 className="text-balance font-display text-3xl italic text-gold-bright sm:text-4xl">
                    {group.category}
                  </h3>
                  {group.tagline && (
                    <p className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-cream/40">
                      {group.tagline}
                    </p>
                  )}
                  {group.subtitle && (
                    <p className="max-w-md text-pretty text-sm leading-relaxed text-cream/55">
                      {group.subtitle}
                    </p>
                  )}
                </div>

                {flat ? (
                  <div className="rounded-2xl border border-cream/10 bg-cream/[0.03] p-6 sm:p-10">
                    <ul className="grid gap-x-12 gap-y-8 md:grid-cols-2">
                      {group.subsections[0].items.map((item) => (
                        <MenuItemRow key={item.name} item={item} />
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="grid gap-6 sm:grid-cols-2">
                    {group.subsections.map((sub) => (
                      <div
                        key={sub.title}
                        className="rounded-2xl border border-cream/10 bg-cream/[0.03] p-6 sm:p-8"
                      >
                        {sub.title && (
                          <h4 className="font-display text-lg text-cream">
                            {sub.title}
                          </h4>
                        )}
                        {sub.note && (
                          <p className="mt-0.5 text-xs uppercase tracking-wide text-cream/40">
                            {sub.note}
                          </p>
                        )}
                        <ul className="mt-5 flex flex-col gap-6">
                          {sub.items.map((item) => (
                            <MenuItemRow key={item.name} item={item} />
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
