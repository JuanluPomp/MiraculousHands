import { useState } from "react";
import { Building2, Home, Check, Send } from "lucide-react";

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

export const Booking = () => {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const name = (fd.get("name") || "").toString().trim();
    const phone = (fd.get("phone") || "").toString().trim();
    const service = (fd.get("service") || "").toString();
    const modality = (fd.get("modality") || "").toString();

    if (!name || !phone || !service || !modality) {
      setError("Completa los campos obligatorios para continuar.");
      return;
    }
    if (!/^[0-9+\-\s()]{7,}$/.test(phone)) {
      setError("Ingresa un teléfono válido.");
      return;
    }

    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contacto" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="orb h-[500px] w-[500px] -left-40 top-10 bg-sage-soft/50" />
      <div className="orb h-[400px] w-[400px] -right-32 bottom-10 bg-gold-soft/40" />

      <div className="container-luxe relative grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        {/* Left */}
        <div className="reveal">
          <span className="eyebrow">Agenda tu cita</span>
          <h2 className="heading-display mt-5 text-4xl sm:text-5xl lg:text-6xl text-balance">
            ¿Prefieres atención en <span className="italic text-sage-deep">clínica</span> o a{" "}
            <span className="italic text-gold-deep">domicilio</span>?
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed max-w-md">
            Adaptamos la experiencia a tu vida. Elige la modalidad que mejor se ajusta a ti y nuestro
            equipo se encargará del resto.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-10">
            <Option icon={Building2} title="En Clínica" benefits={benefitsClinic} />
            <Option icon={Home} title="A Domicilio" benefits={benefitsHome} />
          </div>
        </div>

        {/* Right form */}
        <div className="relative reveal">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-gold opacity-15 blur-2xl" />
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative rounded-3xl bg-background border border-border p-8 sm:p-10 shadow-elegant"
          >
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-gold">
                  <Check className="h-8 w-8 text-charcoal" />
                </div>
                <h3 className="font-serif text-3xl mb-2">¡Gracias por agendar!</h3>
                <p className="text-muted-foreground max-w-xs mx-auto">
                  Hemos recibido tu solicitud. Un especialista de Miraculous Hands te contactará muy pronto.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm text-gold-deep underline underline-offset-4 hover:text-gold"
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-serif text-2xl sm:text-3xl mb-6 text-charcoal">
                  Solicita tu cita
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Nombre completo *" name="name" type="text" placeholder="Tu nombre" required />
                  <Field label="Teléfono *" name="phone" type="tel" placeholder="+52 555 000 0000" required />
                </div>

                <div className="mt-4">
                  <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                    Servicio de interés *
                  </label>
                  <select
                    name="service"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition"
                  >
                    <option value="" disabled>Selecciona un servicio</option>
                    <option>Rehabilitación de Lesiones</option>
                    <option>Dolor de Espalda / Cuello</option>
                    <option>Terapia Deportiva</option>
                    <option>Postoperatorios</option>
                    <option>Corrección Postural</option>
                    <option>Masajes Terapéuticos</option>
                    <option>Psicología</option>
                    <option>Reiki</option>
                    <option>Homeopatía</option>
                    <option>Valoración Médica General</option>
                  </select>
                </div>

                <fieldset className="mt-4">
                  <legend className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                    Modalidad *
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {["Clínica", "Domicilio"].map((m) => (
                      <label
                        key={m}
                        className="flex items-center gap-3 rounded-xl border border-input px-4 py-3 cursor-pointer hover:border-gold transition has-[:checked]:border-gold has-[:checked]:bg-cream"
                      >
                        <input type="radio" name="modality" value={m} required className="accent-gold" />
                        <span className="text-sm font-medium">{m}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-4">
                  <Field label="Fecha preferida" name="date" type="date" />
                </div>

                <div className="mt-4">
                  <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                    Mensaje
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Cuéntanos brevemente cómo podemos ayudarte"
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="mt-4 text-sm text-destructive">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-shimmer mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-gold px-6 py-4 text-sm font-medium text-charcoal shadow-gold hover:shadow-elegant transition-all hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" />
                  Enviar solicitud
                </button>

                <p className="mt-4 text-xs text-muted-foreground text-center">
                  Tu información se mantiene privada y segura.
                </p>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

const Option = ({
  icon: Icon,
  title,
  benefits,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  benefits: string[];
}) => (
  <div className="rounded-2xl border border-border bg-background/60 p-5 hover:border-gold transition-colors">
    <div className="flex items-center gap-3 mb-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-gold-deep">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="font-serif text-xl">{title}</h3>
    </div>
    <ul className="space-y-2">
      {benefits.map((b) => (
        <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
          <Check className="mt-0.5 h-4 w-4 text-sage-deep shrink-0" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Field = ({
  label,
  name,
  type,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  required?: boolean;
}) => (
  <div>
    <label htmlFor={name} className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
      {label}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      placeholder={placeholder}
      required={required}
      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition"
    />
  </div>
);
