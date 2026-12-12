"use client";

import { useEffect } from "react";
import { ATTRIBUTION_KEY } from "@/lib/attribution";

/**
 * Remembers how this visit started, in this browser tab only. No cookies and no
 * third parties: it is sent to our database only if the visitor submits the form.
 */
export default function Attribution() {
  useEffect(() => {
    if (sessionStorage.getItem(ATTRIBUTION_KEY)) return;
    const params = new URLSearchParams(location.search);
    const referrer = document.referrer ? new URL(document.referrer).hostname : "";
    sessionStorage.setItem(
      ATTRIBUTION_KEY,
      JSON.stringify({
        source: params.get("utm_source") ?? (referrer !== location.hostname ? referrer : ""),
        medium: params.get("utm_medium") ?? "",
        campaign: params.get("utm_campaign") ?? "",
        landing_page: location.pathname,
      }),
    );
  }, []);
  return null;
}
