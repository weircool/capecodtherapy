"use client";

import { createAuthClient } from "better-auth/react";
import { useState } from "react";
import { button, input } from "../ui";

const authClient = createAuthClient();

export default function LoginForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(form: FormData) {
    setBusy(true);
    setError("");
    const { error } = await authClient.signIn.email({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    if (error) {
      setError(error.status === 429 ? "Too many tries. Wait a minute." : "Email or password is wrong.");
      setBusy(false);
      return;
    }
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- full reload so the session cookie applies
    window.location.assign("/admin");
  }

  return (
    <form action={signIn} className="mt-6 grid gap-4">
      <label>
        Email
        <input className={input} name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input className={input} name="password" type="password" autoComplete="current-password" required />
      </label>
      <button className={button} disabled={busy}>Sign in</button>
      {error && <p role="alert" className="font-semibold text-coral-deep">{error}</p>}
    </form>
  );
}
