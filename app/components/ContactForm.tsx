"use client";

import { useActionState } from "react";
import { submitLead } from "@/app/actions";
import { ATTRIBUTION_KEY } from "@/lib/attribution";
import { heardAbout } from "@/lib/referrals";

const field = "mt-1 w-full rounded-xl border border-ink/60 bg-white px-4 py-3 text-ink caret-coral";

export default function ContactForm({ submitLabel }: { submitLabel: string }) {
  const [state, action, pending] = useActionState(submitLead, null);

  if (state?.ok) {
    return <p role="status" className="rounded-2xl bg-white p-8 text-xl text-ink">{state.message}</p>;
  }

  function send(form: FormData) {
    const saved = JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY) ?? "{}");
    for (const [key, value] of Object.entries(saved)) form.set(key, String(value));
    return action(form);
  }

  return (
    <form action={send} className="grid gap-4 sm:grid-cols-2">
      <label>
        First name
        <input className={field} name="first" autoComplete="given-name" required />
      </label>
      <label>
        Last name
        <input className={field} name="last" autoComplete="family-name" required />
      </label>
      <label>
        Phone
        <input className={field} name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        Email
        <input className={field} name="email" type="email" autoComplete="email" />
      </label>
      <label className="sm:col-span-2">
        Message
        <textarea className={field} name="message" rows={5} maxLength={2000} required />
      </label>
      <label className="sm:col-span-2">
        How did you hear about us? (optional)
        <select className={field} name="heard_about" defaultValue="">
          <option value="">Choose one</option>
          {heardAbout.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label className="hidden" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="sm:col-span-2">
        <p className="mb-4 text-base">
          Please do not include health or medical details here. We will talk about those privately.
        </p>
        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer rounded-full bg-coral px-10 py-4 font-semibold text-white transition-colors hover:bg-coral-deep disabled:opacity-60"
        >
          {pending ? "Sending…" : submitLabel}
        </button>
        {state && <p role="alert" className="mt-3 rounded-lg bg-white px-3 py-2 font-semibold text-coral-deep">{state.message}</p>}
      </div>
    </form>
  );
}
