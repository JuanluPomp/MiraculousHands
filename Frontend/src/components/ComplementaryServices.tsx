import { Stethoscope, Brain, Sparkles, Leaf } from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Valoración Médica General",
    desc: "Diagnóstico integral con visión holística de tu salud y bienestar.",
  },
  {
    icon: Brain,
    title: "Psicología",
    desc: "Acompañamiento profesional para ansiedad, estrés y manejo del dolor crónico.",
  },
  {
    icon: Sparkles,
    title: "Reiki",
    desc: "Relajación profunda y bienestar energético mediante terapia japonesa milenaria.",
  },
  {
    icon: Leaf,
    title: "Homeopatía Complementaria",
    desc: "Tratamientos suaves y personalizados que apoyan tu proceso de sanación.",
  },
];

export const ComplementaryServices = () => (
  <section className="relative py-24 sm:py-32 bg-cream/60 bg-noise overflow-hidden">
    {/* decorative orbs */}
    <div className="orb h-[400px] w-[400px] -left-32 top-20 bg-sage-soft/70" />
    <div className="orb h-[400px] w-[400px] -right-32 bottom-0 bg-gold-soft/40" />

    <div className="container-luxe relative">
      <div className="max-w-2xl mb-16 reveal">
        <span className="eyebrow">Servicios Complementarios</span>
        <h2 className="heading-display mt-5 text-4xl sm:text-5xl lg:text-6xl text-balance">
          Una mirada <span className="italic text-gold-deep">holística</span> a tu bienestar
        </h2>
        <div className="gold-divider mt-6" />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {services.map(({ icon: Icon, title, desc }, i) => (
          <article
            key={title}
            className="group flex items-start gap-6 rounded-3xl bg-background/80 backdrop-blur border border-border p-7 transition-all duration-500 hover:border-gold hover:shadow-elegant hover:-translate-y-1 reveal"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="shrink-0 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-sage text-charcoal/80 group-hover:bg-gradient-gold transition-all duration-500">
              <Icon className="h-9 w-9" strokeWidth={1.4} />
            </div>
            <div className="flex-1 pt-1">
              <h3 className="font-serif text-2xl text-charcoal leading-tight mb-2">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
