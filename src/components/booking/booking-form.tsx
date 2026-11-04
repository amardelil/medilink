"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CalendarCheck, CircleCheck, LoaderCircle } from "lucide-react";
import { createAppointment } from "@/app/actions/booking";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, HoneypotField, controlClass } from "@/components/ui/form";
import { BOOKING_WINDOW_DAYS, SLOT_LABELS, TIME_SLOTS, addDays, formatBookingDate, sortWeekdays, todayInAddis } from "@/lib/booking";
import type { BookingState } from "@/lib/form-state";
import type { BookingOptions } from "@/lib/queries";

const initialState: BookingState = { status: "idle" };

export function BookingForm({ doctors, services }: BookingOptions) {
  const searchParams = useSearchParams();
  const [resetKey, setResetKey] = useState(0);
  const initialDoctorId = doctors.find((d) => d.slug === searchParams.get("doctor"))?.id;
  const initialServiceId = services.find((s) => s.slug === searchParams.get("service"))?.id;

  return <BookingFormInner key={resetKey} doctors={doctors} services={services} initialDoctorId={initialDoctorId} initialServiceId={initialServiceId} onReset={() => setResetKey((key) => key + 1)} />;
}

function BookingFormInner({ doctors, services, initialDoctorId, initialServiceId, onReset }: BookingOptions & { initialDoctorId: number | undefined; initialServiceId: number | undefined; onReset: () => void; }) {
  const [state, formAction, pending] = useActionState(createAppointment, initialState);
  const [doctorId, setDoctorId] = useState(initialDoctorId !== undefined ? String(initialDoctorId) : "");
  const dateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const input = dateRef.current;
    if (!input) return;
    const today = todayInAddis();
    input.min = today;
    input.max = addDays(today, BOOKING_WINDOW_DAYS);
  }, []);

  if (state.status === "success") return <Confirmation state={state} onReset={onReset} />;

  const values = state.status === "error" ? state.values : null;
  const errors = state.status === "error" ? state.fieldErrors : {};
  const selectedDoctor = doctors.find((doctor) => String(doctor.id) === doctorId);

  return (
    <form action={formAction} className="relative space-y-6" aria-busy={pending}>
      {state.status === "error" ? <div role="alert" className="rounded-xl bg-danger-soft px-4 py-3 text-sm font-medium text-danger">{state.message}</div> : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="patientName" label="Full name" required error={errors.patientName}>
          {(aria) => <input {...aria} name="patientName" type="text" autoComplete="name" required defaultValue={values?.patientName} className={controlClass} />}
        </Field>
        <Field id="patientPhone" label="Phone number" required error={errors.patientPhone} hint="We'll call to confirm your appointment.">
          {(aria) => <input {...aria} name="patientPhone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="0911 234 567" defaultValue={values?.patientPhone} className={controlClass} />}
        </Field>
      </div>

      <Field id="patientEmail" label="Email" error={errors.patientEmail}>
        {(aria) => <input {...aria} name="patientEmail" type="email" autoComplete="email" defaultValue={values?.patientEmail} className={controlClass} />}
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="doctorId" label="Doctor" required error={errors.doctorId}>
          {(aria) => (
            <select {...aria} name="doctorId" required value={doctorId} onChange={(event) => setDoctorId(event.target.value)} className={controlClass}>
              <option value="">Select a doctor</option>
              {doctors.map((doctor) => <option key={doctor.id} value={doctor.id}>{doctor.fullName} · {doctor.specializationName}</option>)}
            </select>
          )}
        </Field>
        <Field id="serviceId" label="Service" error={errors.serviceId}>
          {(aria) => (
            <select {...aria} name="serviceId" defaultValue={values?.serviceId ?? (initialServiceId !== undefined ? String(initialServiceId) : "")} className={controlClass}>
              <option value="">General visit / not sure</option>
              {services.map((service) => <option key={service.id} value={service.id}>{service.name}</option>)}
            </select>
          )}
        </Field>
      </div>

      <Field id="preferredDate" label="Preferred date" required error={errors.preferredDate} hint={selectedDoctor ? `${selectedDoctor.fullName} sees patients: ${sortWeekdays(selectedDoctor.availableDays).join(", ") || "no days set"}.` : "Choose a doctor to see which days they're available."}>
        {(aria) => <input {...aria} ref={dateRef} name="preferredDate" type="date" required defaultValue={values?.preferredDate} className={controlClass} />}
      </Field>

      <fieldset aria-describedby={errors.preferredSlot ? "preferredSlot-error" : undefined}>
        <legend className="mb-1.5 text-sm font-medium text-ink">Preferred time of day<span aria-hidden="true" className="text-danger"> *</span></legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {TIME_SLOTS.map((slot, index) => (
            <label key={slot} className="flex cursor-pointer items-start gap-3 rounded-xl p-4 ring-1 ring-inset ring-line has-[:checked]:bg-primary-soft has-[:checked]:ring-2 has-[:checked]:ring-primary">
              <input type="radio" name="preferredSlot" value={slot} required={index === 0} defaultChecked={values?.preferredSlot === slot} className="mt-1 size-4 accent-primary" />
              <span><span className="block text-sm font-semibold text-ink">{SLOT_LABELS[slot].label}</span><span className="block text-xs text-ink-muted">{SLOT_LABELS[slot].hours}</span></span>
            </label>
          ))}
        </div>
        {errors.preferredSlot ? <p id="preferredSlot-error" className="mt-1.5 text-sm font-medium text-danger">{errors.preferredSlot}</p> : null}
      </fieldset>

      <Field id="reason" label="Reason for visit" error={errors.reason}>
        {(aria) => <textarea {...aria} name="reason" rows={4} maxLength={500} defaultValue={values?.reason} className={controlClass} />}
      </Field>

      <HoneypotField />

      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
        {pending ? <><LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> Sending request…</> : <><CalendarCheck className="size-5" aria-hidden="true" /> Request appointment</>}
      </Button>
    </form>
  );
}

function Confirmation({ state, onReset }: { state: Extract<BookingState, { status: "success" }>; onReset: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => { headingRef.current?.focus(); }, []);

  return (
    <div className="text-center">
      <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-success-soft text-success"><CircleCheck className="size-8" aria-hidden="true" /></span>
      <h2 ref={headingRef} tabIndex={-1} className="mt-5 text-2xl font-bold text-ink focus:outline-none">Request received</h2>
      <p className="mt-2 text-ink-muted">Your reference number is <span className="font-mono text-lg font-semibold text-ink">{state.reference}</span>.</p>

      <dl className="mx-auto mt-8 max-w-sm space-y-3 rounded-xl bg-surface-muted p-5 text-left text-sm">
        <div className="flex justify-between gap-4"><dt className="text-ink-muted">Doctor</dt><dd className="text-right font-medium text-ink">{state.doctorName}</dd></div>
        <div className="flex justify-between gap-4"><dt className="text-ink-muted">Date</dt><dd className="text-right font-medium text-ink">{formatBookingDate(state.preferredDate)}</dd></div>
        <div className="flex justify-between gap-4"><dt className="text-ink-muted">Time of day</dt><dd className="text-right font-medium text-ink">{state.slotLabel}</dd></div>
      </dl>

      <p className="mt-6 text-sm text-ink-muted">This is a request, not a confirmed slot yet. We&apos;ll call you on <span className="font-medium text-ink">{state.phone}</span> to confirm.</p>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button variant="secondary" onClick={onReset}>Book another appointment</Button>
        <ButtonLink href="/" variant="ghost">Back to home</ButtonLink>
      </div>
    </div>
  );
}