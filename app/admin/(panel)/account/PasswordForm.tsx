"use client";

import { createAuthClient } from "better-auth/react";
import { useState } from "react";
import { button, card, input } from "../../ui";

const authClient = createAuthClient();

export default function PasswordForm() {
  const [message, setMessage] = useState("");

  async function change(form: FormData) {
    const { error } = await authClient.changePassword({
      currentPassword: String(form.get("current")),
      newPassword: String(form.get("next")),
      revokeOtherSessions: true,
    });
    setMessage(error ? (error.message ?? "That did not work.") : "Password changed.");
  }

  return (
    <form action={change} className={`${card} grid max-w-md gap-4`}>
      <label>Current password<input className={input} name="current" type="password" autoComplete="current-password" required /></label>
      <label>New password (8+ characters)<input className={input} name="next" type="password" autoComplete="new-password" minLength={8} required /></label>
      <div><button className={button}>Change password</button></div>
      <p role="status">{message}</p>
    </form>
  );
}
