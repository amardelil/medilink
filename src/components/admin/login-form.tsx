"use client";
import { useActionState } from "react";
import { LoaderCircle, LogIn } from "lucide-react";
import { login } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Field, controlClass } from "@/components/ui/form";
import type { LoginState } from "@/lib/form-state";

const initialState: LoginState = { error: null };
export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);
  return (
    <form action={formAction} className="space-y-6" aria-busy={pending}>
      <Field id="password" label="Password" required error={state.error ?? undefined}>
        {(aria) => <input {...aria} name="password" type="password" autoComplete="current-password" required className={controlClass} />}
      </Field>
      <Button type="submit" size="lg" disabled={pending} className="w-full">
        {pending ? <><LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> Checking…</> : <><LogIn className="size-5" aria-hidden="true" /> Sign in</>}
      </Button>
    </form>
  );
}