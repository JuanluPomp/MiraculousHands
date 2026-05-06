import {
  Activity,
  Bone,
  Dumbbell,
  Stethoscope,
  PersonStanding,
  HandHeart,
} from "lucide-react";

const services = [
  {
    icon: Activity,
    title: "Rehabilitación de Lesiones",
    desc: "Recupera movilidad y fuerza con planes terapéuticos progresivos y monitoreados.",
  },
  {
    icon: Bone,
    title: "Dolor de Espalda, Cuello y Articulaciones",
    desc: "Alivio dirigido y técnicas manuales para devolver libertad de movimiento.",
  },
  {
    icon: Dumbbell,
    title: "Terapia Deportiva",
    desc: "Optimización del rendimiento y prevención de lesiones para atletas y aficionados.",
  },
  {
    icon: Stethoscope,
    title: "Postoperatorios",
    desc: "Acompañamiento integral para una recuperación segura tras cirugías.",
  },
  {
    icon: PersonStanding,
    title: "Corrección Postural",
    desc: "Reeducación corporal para alinear, equilibrar y prevenir el dolor crónico.",
  },
  {
    icon: HandHeart,
    title: "Masajes Terapéuticos",
    desc: "Liberación de tensión muscular con técnicas profundas y relajantes.",
  },
];

export const Services = () => (
  <section id="servicios" className="relative py-24 sm:py-32">
    <div className="container-luxe">
      <div className="max-w-2xl mb-16 reveal">
        <span className="eyebrow">Servicios Principales</span>
        <h2 className="heading-display mt-5 text-4xl sm:text-5xl lg:text-6xl text-balance">
          Cuidado <span className="italic text-sage-deep">terapéutico</span> a la medida de tu cuerpo
        </h2>
        <div className="gold-divider mt-6" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(({ icon: Icon, title, desc }, i) => (
          <article
            key={title}
            className="group relative overflow-hidden rounded-3xl bg-background border border-border p-8 shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-elegant hover:border-gold reveal"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            {/* gold corner accent */}
            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-gold opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30" />

            <div className="relative">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cream text-gold-deep transition-colors group-hover:bg-gradient-gold group-hover:text-charcoal">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-2xl text-charcoal mb-3 leading-tight">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>

              <div className="mt-6 h-px w-12 bg-gold/40 transition-all duration-500 group-hover:w-24" />
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
