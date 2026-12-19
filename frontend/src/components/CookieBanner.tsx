"use client";

import { useEffect, useState } from "react";

const COOKIE_NAME = "chakravega_consent";

function setConsentCookie() {
  document.cookie = `${COOKIE_NAME}=accepted;path=/;max-age=${60 * 60 * 24 * 365};SameSite=Lax`;
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const cookies = document.cookie || "";
    if (!cookies.includes(`${COOKIE_NAME}=`)) {
      setVisible(true);
    }
  }, []);

  const acceptCookies = async () => {
    setSaving(true);
    setConsentCookie();

    try {
      await fetch("/api/cookie-consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accepted: true }),
      });
    } catch (error) {
      console.error("Cookie consent save failed:", error);
    }

    setVisible(false);
    setSaving(false);
  };

  const customizeCookies = () => {
    window.location.href = "/cookies-policy";
  };

  if (!visible) {
    return null;
  }

  return (
    <aside
      aria-label="Cookie consent"
      className="surface-card fixed bottom-4 left-1/2 z-50 w-[min(94%,700px)] -translate-x-1/2 rounded-3xl p-5 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
      style={{ background: "rgba(10,15,22,0.92)" }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="font-tight text-sm font-semibold text-[var(--cool-white)]">
            Cookies help us deliver a personalized and secure experience.
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
            Accept cookies for full access, or customize your preferences before continuing.
          </p>
        </div>

        <div className="flex flex-shrink-0 gap-2 max-[420px]:flex-col">
          <button type="button" onClick={customizeCookies} className="btn btn-ghost btn-sm">
            Customize
          </button>
          <button
            type="button"
            onClick={acceptCookies}
            disabled={saving}
            className="btn btn-primary btn-sm disabled:opacity-60"
          >
            {saving ? "Saving..." : "Accept Cookies"}
          </button>
        </div>
      </div>
    </aside>
  );
}
