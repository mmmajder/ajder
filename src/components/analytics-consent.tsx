"use client";

import { useRef, useState } from "react";
import posthog from "posthog-js";

const analyticsEnabled =
  process.env.NODE_ENV === "production" &&
  Boolean(process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN && process.env.NEXT_PUBLIC_POSTHOG_HOST);

export function AnalyticsConsent() {
  const [open, setOpen] = useState(false);
  const settingsButton = useRef<HTMLButtonElement>(null);

  if (!analyticsEnabled) return null;

  function close() {
    setOpen(false);
    settingsButton.current?.focus();
  }

  function choose(allow: boolean) {
    if (allow) posthog.opt_in_capturing({ captureEventName: false });
    else posthog.opt_out_capturing();
    close();
  }

  return (
    <div
      className="analytics-control"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.stopPropagation();
          close();
        }
      }}
    >
      <button
        ref={settingsButton}
        type="button"
        className="analytics-settings"
        aria-expanded={open}
        aria-controls="analytics-consent-panel"
        onClick={() => setOpen((value) => !value)}
      >
        Analytics settings
      </button>
      <section
        id="analytics-consent-panel"
        className="analytics-consent"
        aria-labelledby="analytics-consent-title"
        hidden={!open}
      >
        <h2 id="analytics-consent-title">Analytics settings</h2>
        <p>Choose whether to allow analytics cookies or use cookieless analytics. You can change this anytime.</p>
        <div className="analytics-consent-actions">
          <button type="button" className="analytics-allow" onClick={() => choose(true)}>Allow analytics</button>
          <button type="button" className="analytics-decline" onClick={() => choose(false)}>Keep it cookieless</button>
        </div>
      </section>
    </div>
  );
}
