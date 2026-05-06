import { GraduationCap, BadgeCheck, Video, ShoppingBag } from "lucide-react";

const extras = [
  { icon: GraduationCap, title: "Talleres de Postura", desc: "Aprende en grupo." },
  { icon: BadgeCheck, title: "Membresías Mensuales", desc: "Cuidado constante." },
  { icon: Video, title: "Teleconsultas Online", desc: "Donde estés." },
  { icon: ShoppingBag, title: "Productos Ortopédicos", desc: "Selección curada." },
];

export const Extras = () => (
  <section className="py-20 sm:py-24 bg-cream/40">
    <div className="container-luxe">
      <div className="max-w-xl mb-12 reveal">
        <span className="eyebrow">Más para tu bienestar</span>
        <h2 className="heading-display mt-4 text-3xl sm:text-4xl lg:text-5xl text-balance">
          Extras y <span className="italic text-gold-deep">membresías</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {extras.map(({ icon: Icon, title, desc }, i) => (
          <article
            key={title}
            className="group rounded-2xl bg-background border border-border p-6 transition-all hover:border-gold hover:-translate-y-1 hover:shadow-soft reveal"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cream text-gold-deep group-hover:bg-gradient-gold group-hover:text-charcoal transition-colors">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="font-serif text-lg leading-tight mb-1">{title}</h3>
            <p className="text-xs text-muted-foreground">{desc}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
