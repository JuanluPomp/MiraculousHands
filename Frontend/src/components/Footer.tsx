import { Instagram, Facebook, Mail, Phone, MapPin, Clock } from "lucide-react";
import { Logo } from "./Logo";

export const Footer = () => (
  <footer className="relative bg-charcoal-deep text-background pt-20 pb-10 overflow-hidden">
    <div className="orb h-[400px] w-[400px] -right-40 -top-20 bg-gold/10" />

    <div className="container-luxe relative grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-4 space-y-5">
        <div className="text-background">
          <Logo className="[&_div]:text-background [&_.text-gold-deep]:text-gold [&_.text-muted-foreground]:text-background/60" />
        </div>
        <p className="text-sm leading-relaxed text-background/70 max-w-xs">
          Centro Integral de Bienestar y Rehabilitación. Sanación que combina cuerpo, mente y energía.
        </p>
        <div className="flex gap-3">
          {[Instagram, Facebook, Mail].map((Icon, i) => (
            <a
              key={i}
              href="#"
              aria-label="Red social"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background/80 hover:bg-gold hover:text-charcoal hover:border-gold transition-colors"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      <div className="lg:col-span-2">
        <h4 className="text-xs uppercase tracking-[0.25em] text-gold mb-5">Navegación</h4>
        <ul className="space-y-3 text-sm text-background/80">
          {["Inicio", "Servicios", "Programas", "Sobre Nosotros", "Contacto"].map((l) => (
            <li key={l}>
              <a href="#" className="hover:text-gold transition-colors">{l}</a>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-3">
        <h4 className="text-xs uppercase tracking-[0.25em] text-gold mb-5">Contacto</h4>
        <ul className="space-y-3 text-sm text-background/80">
          <li className="flex items-start gap-3">
            <Phone className="h-4 w-4 mt-0.5 text-gold shrink-0" />
            <span>+52 555 000 0000</span>
          </li>
          <li className="flex items-start gap-3">
            <Mail className="h-4 w-4 mt-0.5 text-gold shrink-0" />
            <span>hola@miraculoushands.com</span>
          </li>
          <li className="flex items-start gap-3">
            <MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" />
            <span>Av. Bienestar 123, Col. Serenidad</span>
          </li>
        </ul>
      </div>

      <div className="lg:col-span-3">
        <h4 className="text-xs uppercase tracking-[0.25em] text-gold mb-5">Horarios</h4>
        <ul className="space-y-3 text-sm text-background/80">
          <li className="flex items-start gap-3">
            <Clock className="h-4 w-4 mt-0.5 text-gold shrink-0" />
            <div>
              <div>Lun – Vie · 8:00 – 20:00</div>
              <div>Sábado · 9:00 – 14:00</div>
              <div>Domingo · Solo a domicilio</div>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <div className="container-luxe relative mt-16 pt-8 border-t border-background/10 flex flex-col sm:flex-row gap-4 items-center justify-between text-xs text-background/50">
      <p>© {new Date().getFullYear()} Miraculous Hands. Todos los derechos reservados.</p>
      <p className="font-serif italic text-background/70">Sanar es un acto de amor.</p>
    </div>
  </footer>
);
