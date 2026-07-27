"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <section className="mt-24 md:mt-32 bg-surface">
      <div className="container-page py-16 md:py-20 flex flex-col items-center text-center">
        <h2 className="font-display text-3xl md:text-4xl tracking-tight max-w-lg">
          Get early access to new drops
        </h2>
        <p className="mt-3 text-sm text-ink-soft max-w-sm">
          One email a week, at most. Restocks, new arrivals, and the occasional
          discount on things worth keeping.
        </p>
        {submitted ? (
          <p className="mt-8 font-mono text-sm text-accent2">you&apos;re on the list.</p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex w-full max-w-sm gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-label="Email address"
              className="flex-1 border border-line bg-bg px-4 py-3 text-sm placeholder:text-ink-faint focus:outline-none focus:border-ink"
            />
            <Button type="submit">Sign up</Button>
          </form>
        )}
      </div>
    </section>
  );
}
