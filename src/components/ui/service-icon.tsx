import { Baby, Bone, Brain, Eye, FlaskConical, Flower2, HeartPulse, Smile, Sparkles, Stethoscope, type LucideIcon } from "lucide-react";
const icons: Record<string, LucideIcon> = { Stethoscope, Baby, HeartPulse, Bone, Eye, Brain, Smile, FlaskConical, Flower2, Sparkles };
export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Stethoscope;
  return <Icon className={className} aria-hidden="true" />;
}