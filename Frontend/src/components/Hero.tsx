import { useEffect, useRef } from "react";
import { CalendarHeart, Home, Sparkles } from "lucide-react";
import { BotanicalLeaf } from "./BotanicalLeaf";

export const Hero = () => {
  const bgRef = useRef<HTMLDivElement>(null);

  // Subtle parallax
  useEffect(() => {
    const onScroll = () => {
      if (!bgRef.current) return;
      const y = window.scrollY;
      bgRef.current.style.transform = `translate3d(0, ${y * 0.18}px, 0)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen overflow-hidden pt-32 pb-24 bg-gradient-hero"
    >
      {/* Floating orbs */}
      <div ref={bgRef} aria-hidden="true" className="absolute inset-0">
        <div className="orb h-[420px] w-[420px] -left-20 top-10 bg-sage-soft animate-float-slow" />
        <div className="orb h-[520px] w-[520px] -right-32 top-40 bg-gold-soft/70 animate-float-slow" style={{ animationDelay: "-4s" }} />
        <div className="orb h-[300px] w-[300px] left-1/3 bottom-0 bg-cream-deep animate-float-slow" style={{ animationDelay: "-8s" }} />
      </div>

      {/* Botanical decoration */}
      <BotanicalLeaf className="absolute -right-10 top-24 h-[420px] w-auto text-sage-deep/25 hidden md:block" />
      <BotanicalLeaf className="absolute -left-16 bottom-0 h-[360px] w-auto text-gold/20 rotate-12 hidden lg:block" />

      <div className="container-luxe relative grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8">
          <div className="eyebrow opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Centro Integral de Bienestar
          </div>

          <h1 className="heading-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] text-balance opacity-0 animate-fade-in" style={{ animationDelay: "0.25s" }}>
            Sana tu cuerpo.
            <br />
            <span className="italic font-light text-sage-deep">Equilibra</span> tu mente.
            <br />
            Renueva tu <span className="text-gold-deep italic">energía</span>.
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty opacity-0 animate-fade-in" style={{ animationDelay: "0.45s" }}>
            Centro Integral de Bienestar y Rehabilitación. Fisioterapia, psicología, reiki,
            homeopatía y más — atendido por un equipo de profesionales certificados.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2 opacity-0 animate-fade-in" style={{ animationDelay: "0.65s" }}>
            <a
              href="#contacto"
              className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-4 text-sm font-medium text-background shadow-elegant hover:-translate-y-0.5 transition-transform"
            >
              <CalendarHeart className="h-4 w-4" />
              Agendar Cita en Clínica
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/20 bg-background/60 backdrop-blur px-7 py-4 text-sm font-medium hover:border-gold hover:bg-cream transition-colors"
            >
              <Home className="h-4 w-4" />
              Solicitar Servicio a Domicilio
            </a>
          </div>

          <div className="flex items-center gap-6 pt-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.85s" }}>
            <div className="flex -space-x-3">
              {["#C8A96E", "#8FAF8F", "#2A2A2A"].map((c, i) => (
                <div
                  key={i}
                  className="h-10 w-10 rounded-full border-2 border-background shadow-soft"
                  style={{ background: c }}
                />
              ))}
            </div>
            <div className="text-sm">
              <div className="font-medium">+500 pacientes atendidos</div>
              <div className="text-muted-foreground">Equipo multidisciplinario</div>
            </div>
          </div>
        </div>

        {/* Visual side */}
        <div className="lg:col-span-5 relative opacity-0 animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <HeroVisual />

          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 sm:left-4 z-10 inline-flex items-center gap-2 rounded-full bg-background/90 backdrop-blur-md border border-border px-5 py-3 shadow-elegant animate-float">
            <Sparkles className="h-4 w-4 text-gold" />
            <span className="text-sm font-medium">Servicio a Domicilio Disponible</span>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground animate-fade-in-slow">
        <span>Descubre</span>
        <div className="h-10 w-px bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
};

const HeroVisual = () => (
  <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
    {/* Concentric energy circles around abstract hands */}
    <svg viewBox="0 0 400 500" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id="glow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="hsl(36 55% 78%)" stopOpacity="0.9" />
          <stop offset="60%" stopColor="hsl(120 22% 88%)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="hsl(48 33% 97%)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="handGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="hsl(36 45% 60%)" />
          <stop offset="100%" stopColor="hsl(34 40% 45%)" />
        </linearGradient>
      </defs>

      {/* glow */}
      <circle cx="200" cy="220" r="220" fill="url(#glow)" />

      {/* concentric rings */}
      {[60, 100, 140, 180].map((r, i) => (
        <circle
          key={r}
          cx="200"
          cy="220"
          r={r}
          fill="none"
          stroke="hsl(36 45% 60%)"
          strokeOpacity={0.25 - i * 0.04}
          strokeWidth="0.6"
        />
      ))}

      {/* central energy orb */}
      <circle cx="200" cy="220" r="32" fill="url(#handGrad)" opacity="0.25" />
      <circle cx="200" cy="220" r="14" fill="hsl(36 55% 78%)" />

      {/* abstract hands (left) */}
      <g stroke="hsl(130 18% 38%)" strokeWidth="1.8" fill="none" strokeLinecap="round">
        <path d="M70 360 Q 90 280 150 250 Q 175 240 195 230" />
        <path d="M55 350 Q 75 270 135 235" />
        <path d="M85 370 Q 105 290 165 260" />
        <path d="M100 380 Q 120 300 178 268" />
        <path d="M115 390 Q 135 310 188 275" />
      </g>
      {/* abstract hands (right) */}
      <g stroke="hsl(130 18% 38%)" strokeWidth="1.8" fill="none" strokeLinecap="round">
        <path d="M330 360 Q 310 280 250 250 Q 225 240 205 230" />
        <path d="M345 350 Q 325 270 265 235" />
        <path d="M315 370 Q 295 290 235 260" />
        <path d="M300 380 Q 280 300 222 268" />
        <path d="M285 390 Q 265 310 212 275" />
      </g>

      {/* energy particles */}
      {[
        [200, 90, 4], [140, 120, 3], [260, 110, 3],
        [110, 200, 3], [290, 200, 4], [200, 360, 3],
        [160, 410, 2], [240, 420, 3],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="hsl(36 45% 60%)" opacity="0.7">
          <animate
            attributeName="opacity"
            values="0.3;0.9;0.3"
            dur={`${3 + i * 0.4}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}

      {/* gold frame */}
      <rect x="20" y="20" width="360" height="460" rx="180" fill="none" stroke="hsl(36 45% 60%)" strokeOpacity="0.4" strokeWidth="0.8" />
    </svg>
  </div>
);
