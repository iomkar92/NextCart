"use client";

import Link from "next/link";
import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function LoginPage() {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => setSubmitting(false), 800);
  }

  return (
    <div className="container-page py-16 md:py-24 flex justify-center">
      <div className="w-full max-w-sm">
        <span className="font-mono text-xs uppercase tracking-widest2 text-signal">Welcome back</span>
        <h1 className="font-display text-4xl tracking-tight mt-1 mb-8">Sign in</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <Input label="Email" type="email" required placeholder="you@example.com" />
          <div>
            <Input label="Password" type="password" required placeholder="••••••••" />
            <Link href="/" className="text-xs text-ink-soft underline mt-2 inline-block">
              Forgot password?
            </Link>
          </div>
          <Button type="submit" size="lg" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <p className="text-sm text-ink-soft mt-8">
          New to NextCart?{" "}
          <Link href="/register" className="text-ink underline">
            Create an account
          </Link>
        </p>

        <p className="text-xs text-ink-faint mt-10">
          This is a front-end preview. Accounts aren&apos;t stored yet — the CMS and auth backend are coming next.
        </p>
      </div>
    </div>
  );
}
