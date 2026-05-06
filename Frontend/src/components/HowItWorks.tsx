import { CalendarCheck, ClipboardList, Sparkles } from "lucide-react";

const steps = [
  {
    n: "1",
    icon: CalendarCheck,
    title: "Agenda tu cita",
    desc: "Elige modalidad: en clínica o servicio a domicilio según tu comodidad.",
  },
  {
    n: "2",
    icon: ClipboardList,
    title: "Valoración personalizada",
    desc: "Evaluación profunda con nuestros especialistas para entender tus necesidades.",
  },
  {
    n: "3",
    icon: Sparkles,
    title: "Tu plan integral comienza",
    desc: "Iniciamos un camino de bienestar adaptado a tu cuerpo, mente y ritmo.",
  },
];

export const HowItWorks = () => (
  <section id="sobre" className="relative py-24 sm:py-32">
    <div className="container-luxe">
      <div className="max-w-2xl mx-auto text-center mb-20 reveal">
        <span className="eyebrow mx-auto justify-center">¿Cómo funciona?</span>
        <h2 className="heading-display mt-5 text-4xl sm:text-5xl lg:text-6xl text-balance">
          Tres pasos hacia tu <span className="italic text-sage-deep">renovación</span>
        </h2>
        <div className="gold-divider mt-6 mx-auto" />
      </div>

      <div className="grid md:grid-cols-3 gap-8 relative">
        {/* connecting line */}
        <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

        {steps.map(({ n, icon: Icon, title, desc }, i) => (
          <div key={n} className="text-center reveal" style={{ transitionDelay: `${i * 120}ms` }}>
            <div className="relative mx-auto mb-8 h-24 w-24">
              <div className="absolute inset-0 rounded-full bg-gradient-gold opacity-20 blur-xl" />
              <div className="relative h-full w-full rounded-full bg-background border border-gold/40 flex items-center justify-center shadow-soft">
                <Icon className="h-9 w-9 text-gold-deep" strokeWidth={1.4} />
                <span className="absolute -top-2 -right-2 h-9 w-9 rounded-full bg-charcoal text-background text-sm font-medium flex items-center justify-center font-serif">
                  {n}
                </span>
              </div>
            </div>
            <h3 className="font-serif text-2xl mb-3 text-charcoal">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground max-w-xs mx-auto">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
