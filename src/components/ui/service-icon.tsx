import { Baby, Bone, HeartPulse, Stethoscope, type LucideIcon } from "lucide-react";
const icons: Record<string, LucideIcon> = { Stethoscope, Baby, HeartPulse, Bone };
export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Stethoscope;
  return <Icon className={className} aria-hidden="true" />;
}
