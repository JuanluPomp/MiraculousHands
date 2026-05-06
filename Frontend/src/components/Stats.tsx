import { useCountUp } from "@/hooks/use-count-up";

const stats = [
  { value: 500, suffix: "+", label: "Pacientes Atendidos" },
  { value: 8, suffix: "", label: "Especialidades" },
  { value: 5, suffix: "", label: "Años de Experiencia" },
  { value: 98, suffix: "%", label: "Satisfacción" },
];

const Stat = ({ value, suffix, label }: { value: number; suffix: string; label: string }) => {
  const { ref, value: v } = useCountUp(value, { duration: 2200 });
  return (
    <div className="text-center">
      <div className="font-serif text-5xl sm:text-6xl lg:text-7xl text-charcoal leading-none">
        <span ref={ref}>{v}</span>
        <span className="text-gold-deep">{suffix}</span>
      </div>
      <div className="mt-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">{label}</div>
    </div>
  );
};

export const Stats = () => (
  <section className="relative py-24 sm:py-28 bg-gradient-cream overflow-hidden bg-noise">
    <div className="orb h-[400px] w-[400px] left-1/4 -top-32 bg-gold-soft/40" />
    <div className="orb h-[400px] w-[400px] right-1/4 -bottom-32 bg-sage-soft/60" />

    <div className="container-luxe relative">
      <div className="max-w-xl mx-auto text-center mb-14 reveal">
        <span className="eyebrow mx-auto justify-center">Confianza que crece</span>
        <h2 className="heading-display mt-5 text-3xl sm:text-4xl lg:text-5xl text-balance">
          Resultados que hablan por nosotros
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
        {stats.map((s, i) => (
          <div key={s.label} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
            <Stat {...s} />
          </div>
        ))}
      </div>
    </div>
  </section>
);
