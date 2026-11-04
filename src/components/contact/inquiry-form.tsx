"use client";
import { useActionState } from "react";
import { CircleCheck, LoaderCircle, Send } from "lucide-react";
import { createInquiry } from "@/app/actions/inquiry";
import { Button } from "@/components/ui/button";
import { Field, HoneypotField, controlClass } from "@/components/ui/form";
import type { InquiryState } from "@/lib/form-state";

const initialState: InquiryState = { status: "idle" };

export function InquiryForm() {
  const [state, formAction, pending] = useActionState(createInquiry, initialState);
  const values = state.status === "error" ? state.values : null;
  const errors = state.status === "error" ? state.fieldErrors : {};

  return (
    <form action={formAction} className="relative space-y-6" aria-busy={pending}>
      {state.status === "success" ? (
        <div role="status" className="flex items-start gap-3 rounded-xl bg-success-soft px-4 py-3 text-sm text-success">
          <CircleCheck className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <p><span className="font-semibold">Thank you, {state.name}.</span> Your message has been sent, and we&apos;ll get back to you as soon as we can.</p>
        </div>
      ) : null}

      {state.status === "error" ? <div role="alert" className="rounded-xl bg-danger-soft px-4 py-3 text-sm font-medium text-danger">{state.message}</div> : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Your name" required error={errors.name}>
          {(aria) => <input {...aria} name="name" type="text" autoComplete="name" required defaultValue={values?.name} className={controlClass} />}
        </Field>
        <Field id="email" label="Email" required error={errors.email}>
          {(aria) => <input {...aria} name="email" type="email" autoComplete="email" required defaultValue={values?.email} className={controlClass} />}
        </Field>
      </div>

      <Field id="phone" label="Phone" error={errors.phone}>
        {(aria) => <input {...aria} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0911 234 567" defaultValue={values?.phone} className={controlClass} />}
      </Field>

      <Field id="message" label="Message" required error={errors.message}>
        {(aria) => <textarea {...aria} name="message" rows={6} maxLength={1000} required defaultValue={values?.message} className={controlClass} />}
      </Field>

      <HoneypotField />

      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
        {pending ? <><LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> Sending…</> : <><Send className="size-5" aria-hidden="true" /> Send message</>}
      </Button>
    </form>
  );
}