import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const controlClass = cn(
  "block w-full rounded-xl bg-surface px-4 py-3 text-base text-ink ring-1 ring-inset ring-line",
  "placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-ring",
  "aria-invalid:ring-2 aria-invalid:ring-danger",
);

export type ControlAria = { id: string; "aria-invalid": true | undefined; "aria-describedby": string | undefined; };

export function Field({ id, label, error, hint, required, className, children }: {
  id: string; label: string; error?: string; hint?: string; required?: boolean; className?: string; children: (aria: ControlAria) => ReactNode;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}{required ? <span aria-hidden="true" className="text-danger"> *</span> : <span className="font-normal text-ink-muted"> (optional)</span>}
      </label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {hint ? <p id={hintId} className="mt-1.5 text-sm text-ink-muted">{hint}</p> : null}
      {error ? <p id={errorId} className="mt-1.5 text-sm font-medium text-danger">{error}</p> : null}
    </div>
  );
}

export function HoneypotField() {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
      <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}