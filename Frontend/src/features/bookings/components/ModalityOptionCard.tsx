import type { ComponentType } from "react";
import { Check } from "lucide-react";

interface ModalityOptionCardProps {
  icon: ComponentType<{ className?: string }>;
  title: string;
  benefits: string[];
}

export const ModalityOptionCard = ({ icon: Icon, title, benefits }: ModalityOptionCardProps) => (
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
