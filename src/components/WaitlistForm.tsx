"use client";

import { useState } from "react";

/** Sits in the closing scene on the home page, so its small print is ink, not grey. */
export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "duplicate">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setErrorMsg("");

    // A request that never answers must still answer the visitor. When the
    // store became unreachable the route hung until the platform killed it,
    // so this promise never settled and the button span forever.
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15_000);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
        signal: controller.signal,
      });

      const data = await res.json().catch(() => ({}));

      if (res.status === 429) {
        setStatus("error");
        setErrorMsg("Too many requests. Please try again later.");
      } else if (res.status === 400) {
        setStatus("error");
        setErrorMsg(data.error || "Please enter a valid email.");
      } else if (!res.ok) {
        // Anything else that failed is NOT a signup. This branch used to fall
        // through to success, so a 500 would have told someone they were on
        // the list when nothing had been stored.
        setStatus("error");
        setErrorMsg(data.error || "We couldn't save your address. Please email hello@finsava.com and we'll add you.");
      } else if (data.message?.includes("already")) {
        setStatus("duplicate");
      } else {
        setStatus("success");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg((err as Error)?.name === "AbortError"
        ? "That took too long. Please email hello@finsava.com and we'll add you."
        : "Something went wrong. Please try again.");
    } finally {
      clearTimeout(timeout);
    }
  };

  return (
    <div className="mt-6">
      <p className="text-balance text-lg leading-relaxed">
        Finsava is invite-only for now. Leave your email and we&apos;ll write when your place opens,
        with 14 days of Pro included and no credit card required.
      </p>

      {status === "success" || status === "duplicate" ? (
        <div role="status" className="mx-auto mt-8 max-w-xl rounded-2xl bg-white px-6 py-5">
          <p className="font-semibold">{status === "success" ? "You\u2019re on the list!" : "You\u2019re already on the waitlist!"}</p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {status === "success" ? "We\u2019ll email your invite when your wave opens up." : "We\u2019ll be in touch soon."}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-lg space-y-4">
          <div className="flex flex-col items-stretch gap-3 sm:flex-row">
            <input
              type="email"
              required
              autoComplete="email"
              aria-label="Email address"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-h-[54px] w-full rounded-full border border-[#64748b] bg-white px-6 text-base placeholder:text-[var(--muted)]"
            />
            <button
              type="submit"
              disabled={status === "loading" || !consent}
              className="min-h-[54px] whitespace-nowrap rounded-full bg-[var(--primary)] px-8 font-semibold text-white transition-colors enabled:hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:bg-[#64748b]"
            >
              {status === "loading" ? "Sending..." : "Request an invite"}
            </button>
          </div>
          <label className="flex min-h-11 cursor-pointer items-start justify-center gap-2.5 text-left">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--primary)]"
            />
            <span className="text-sm leading-relaxed">
              I agree to receive product updates from Finsava. View our{" "}
              <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a>.
            </span>
          </label>
        </form>
      )}

      {status === "error" && <p role="alert" className="mt-3 text-sm font-medium text-[#b91c1c]">{errorMsg}</p>}

      <p className="mt-3 text-sm">No spam. Unsubscribe any time.</p>
    </div>
  );
}
