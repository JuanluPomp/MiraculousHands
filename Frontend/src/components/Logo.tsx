interface LogoProps {
  className?: string;
}

export const Logo = ({ className = "" }: LogoProps) => (
  <div className={`flex items-center gap-2.5 ${className}`}>
    <svg
      viewBox="0 0 40 40"
      className="h-9 w-9"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Stylized hands cradling an energy circle */}
      <circle cx="20" cy="19" r="4.5" className="text-gold" stroke="currentColor" />
      <path
        d="M8 24c0-3 1.5-6 4-7.5M8 24c1 4 4.5 7 9 7M8 24l-1.5 3"
        className="text-sage-deep"
        stroke="currentColor"
      />
      <path
        d="M32 24c0-3-1.5-6-4-7.5M32 24c-1 4-4.5 7-9 7M32 24l1.5 3"
        className="text-sage-deep"
        stroke="currentColor"
      />
      <path
        d="M20 8v3M14 10l1.5 2.5M26 10l-1.5 2.5"
        className="text-gold"
        stroke="currentColor"
      />
    </svg>
    <div className="leading-tight">
      <div className="font-serif text-xl tracking-tight text-charcoal">
        Miraculous <span className="text-gold-deep">Hands</span>
      </div>
      <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
        Bienestar Integral
      </div>
    </div>
  </div>
);
