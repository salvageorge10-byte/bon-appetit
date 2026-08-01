import { Leaf, Sofa, HeartHandshake } from "lucide-react";
import { SignatureSeal } from "@/components/SignatureSeal";

const VALUES = [
  {
    icon: Leaf,
    title: "Ingredientes de estación",
    text: "Elegimos productos frescos y de estación para que cada plato tenga sabor real.",
  },
  {
    icon: Sofa,
    title: "Ambiente cuidado",
    text: "Un espacio cálido, pensado para quedarse un rato más de lo previsto.",
  },
  {
    icon: HeartHandshake,
    title: "Atención cercana",
    text: "Recibimos a cada mesa como si fuera la primera vez que abrimos la puerta.",
  },
];

export function AboutSection() {
  return (
    <section id="nosotros" className="scroll-mt-16 bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <span className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          Nuestra cocina
        </span>
        <h2 className="mt-4 text-balance font-display text-4xl leading-tight text-ink sm:text-5xl">
          Una mesa que se siente como en casa
        </h2>
        <SignatureSeal className="mx-auto mt-6" />
        <p className="mx-auto mt-8 max-w-xl text-pretty font-display text-2xl leading-snug text-charcoal/85 italic sm:text-3xl">
          “Cada plato se elabora con técnicas simples y honestas, dejando que
          los sabores auténticos sean protagonistas.”
        </p>

        <ul className="mx-auto mt-16 grid max-w-2xl gap-10 sm:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col items-center gap-2 text-center">
              <Icon className="size-5 text-gold" strokeWidth={1.5} />
              <span className="font-display text-base text-ink">{title}</span>
              <span className="text-sm leading-snug text-charcoal/70">
                {text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
