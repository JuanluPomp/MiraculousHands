import { Award, HeartHandshake, Home, Layers } from "lucide-react";

const items = [
  { icon: Award, label: "Profesionales Certificados" },
  { icon: HeartHandshake, label: "Atención Personalizada" },
  { icon: Home, label: "Servicio a Domicilio" },
  { icon: Layers, label: "Múltiples Disciplinas" },
];

export const TrustBar = () => (
  <section aria-label="Nuestros valores" className="border-y border-border/60 bg-cream/40 py-6">
    <div className="container-luxe grid grid-cols-2 md:grid-cols-4 gap-6">
      {items.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center justify-center gap-3 text-center md:text-left">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background border border-gold/30 text-gold-deep shrink-0">
            <Icon className="h-5 w-5" />
          </div>
          <span className="text-sm font-medium text-foreground/80">{label}</span>
        </div>
      ))}
    </div>
  </section>
);
