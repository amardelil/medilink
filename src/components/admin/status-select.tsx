"use client";
import { useOptimistic, useState, useTransition } from "react";
import { updateAppointmentStatus } from "@/app/admin/actions";
import { APPOINTMENT_STATUSES, STATUS_LABELS, type AppointmentStatusValue } from "@/lib/booking";
import { cn } from "@/lib/utils";

const tone: Record<AppointmentStatusValue, string> = {
  pending: "bg-warning-soft text-warning", confirmed: "bg-primary-soft text-primary",
  completed: "bg-success-soft text-success", cancelled: "bg-danger-soft text-danger",
};

export function StatusSelect({ id, status, reference }: { id: number; status: AppointmentStatusValue; reference: string }) {
  const [optimisticStatus, setOptimisticStatus] = useOptimistic(status);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleChange(value: string) {
    const next = APPOINTMENT_STATUSES.find((candidate) => candidate === value);
    if (!next) return;
    setError(null);
    startTransition(async () => {
      setOptimisticStatus(next);
      const result = await updateAppointmentStatus(id, next);
      if (!result.ok) setError(result.error);
    });
  }

  return (
    <div>
      <label htmlFor={`status-${id}`} className="sr-only">Status for {reference}</label>
      <select id={`status-${id}`} value={optimisticStatus} disabled={isPending} onChange={(e) => handleChange(e.target.value)}
        className={cn("rounded-full border-0 py-1.5 pl-3 pr-8 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary-ring disabled:opacity-60", tone[optimisticStatus])}>
        {APPOINTMENT_STATUSES.map((value) => <option key={value} value={value}>{STATUS_LABELS[value]}</option>)}
      </select>
      {error ? <p role="alert" className="mt-1 text-xs font-medium text-danger">{error}</p> : null}
    </div>
  );
}