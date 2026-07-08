import { Building2, Home } from "lucide-react";
import { ModalityOptionCard } from "./ModalityOptionCard";
import { BookingForm } from "./BookingForm";

const benefitsClinic = [
  "Espacio diseñado para tu confort",
  "Equipamiento profesional completo",
  "Ambiente sereno y privado",
];
const benefitsHome = [
  "Mayor comodidad y privacidad",
  "Ideal para movilidad reducida",
  "Equipo portátil profesional",
];

export const BookingSection = () => (
  <section id="contacto" className="relative py-24 sm:py-32 overflow-hidden">
    <div className="orb h-[500px] w-[500px] -left-40 top-10 bg-sage-soft/50" />
    <div className="orb h-[400px] w-[400px] -right-32 bottom-10 bg-gold-soft/40" />

    <div className="container-luxe relative grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
      <div className="reveal">
        <span className="eyebrow">Agenda tu cita</span>
        <h2 className="heading-display mt-5 text-4xl sm:text-5xl lg:text-6xl text-balance">
          ¿Prefieres atención en <span className="italic text-sage-deep">clínica</span> o a{" "}
          <span className="italic text-gold-deep">domicilio</span>?
        </h2>
        <p className="mt-5 text-muted-foreground leading-relaxed max-w-md">
          Adaptamos la experiencia a tu vida. Elige la modalidad que mejor se ajusta a ti y nuestro equipo se
          encargará del resto.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 mt-10">
          <ModalityOptionCard icon={Building2} title="En Clínica" benefits={benefitsClinic} />
          <ModalityOptionCard icon={Home} title="A Domicilio" benefits={benefitsHome} />
        </div>
      </div>

      <BookingForm />
    </div>
  </section>
);
