"use client";

import { createAuthClient } from "better-auth/react";

const authClient = createAuthClient();

export default function SignOut() {
  return (
    <button
      type="button"
      className="cursor-pointer py-2 underline underline-offset-4"
      onClick={async () => {
        await authClient.signOut();
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- full reload so the session cookie applies
        window.location.assign("/admin/login");
      }}
    >
      Sign out
    </button>
  );
}
