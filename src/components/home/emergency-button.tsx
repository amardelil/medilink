import { Phone } from "lucide-react";
import { EMERGENCY_PHONE } from "@/lib/emergency";

export function EmergencyButton() {
  return (
    <a
      href={`tel:${EMERGENCY_PHONE}`}
      aria-label="Call the emergency line"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-danger px-5 py-4 text-base font-semibold text-white shadow-xl transition-colors hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger focus-visible:ring-offset-2 sm:bottom-8 sm:right-8"
    >
      <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-full bg-danger/60 motion-safe:animate-ping" />
      <Phone className="h-6 w-6" aria-hidden="true" />
      <span className="hidden sm:inline">Emergency</span>
    </a>
  );
}
export default EmergencyButton;