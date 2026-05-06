const programs = [
  {
    n: "01",
    title: "Recuperación Integral Post Cirugía",
    desc: "Plan personalizado para retomar tu vida con seguridad después de una intervención.",
  },
  {
    n: "02",
    title: "Manejo del Dolor Crónico",
    desc: "Estrategia multidisciplinaria que combina cuerpo, mente y energía.",
  },
  {
    n: "03",
    title: "Programa Antiestrés Cuerpo-Mente",
    desc: "Reiki, psicología y masajes terapéuticos para restaurar tu equilibrio interno.",
  },
  {
    n: "04",
    title: "Bienestar para Adultos Mayores",
    desc: "Atención respetuosa enfocada en autonomía, movilidad y calidad de vida.",
  },
  {
    n: "05",
    title: "Rehabilitación Deportiva Total",
    desc: "Vuelve a tu deporte con técnica, fuerza y prevención de recaídas.",
  },
];

export const Programs = () => (
  <section
    id="programas"
    className="relative py-24 sm:py-32 bg-gradient-dark text-background overflow-hidden"
  >
    {/* decorative orbs */}
    <div className="orb h-[500px] w-[500px] -right-40 -top-20 bg-sage-deep/40" />
    <div className="orb h-[400px] w-[400px] -left-32 bottom-0 bg-gold/15" />

    {/* fine gold lines */}
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

    <div className="container-luxe relative">
      <div className="max-w-2xl mb-16 reveal">
        <span className="eyebrow !text-gold">Programas Especiales</span>
        <h2 className="heading-display mt-5 text-4xl sm:text-5xl lg:text-6xl text-background text-balance">
          Caminos <span className="italic text-gold">curados</span> para cada etapa
        </h2>
        <div className="gold-divider mt-6 !via-gold" />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {programs.map((p, i) => (
          <article
            key={p.n}
            className="group relative rounded-3xl border border-background/10 bg-background/[0.04] backdrop-blur-sm p-8 pb-10 transition-all duration-500 hover:bg-background/[0.08] hover:-translate-y-2 reveal"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="font-serif text-7xl text-gold/70 leading-none mb-6 transition-colors group-hover:text-gold">
              {p.n}
            </div>
            <h3 className="font-serif text-2xl text-background leading-tight mb-3">{p.title}</h3>
            <p className="text-sm leading-relaxed text-background/70">{p.desc}</p>

            {/* gold bottom border */}
            <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent transition-all duration-500 group-hover:via-gold-soft" />
          </article>
        ))}
      </div>
    </div>
  </section>
);
