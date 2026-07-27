"use client";

import Link from "next/link";
import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function RegisterPage() {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => setSubmitting(false), 800);
  }

  return (
    <div className="container-page py-16 md:py-24 flex justify-center">
      <div className="w-full max-w-sm">
        <span className="font-mono text-xs uppercase tracking-widest2 text-signal">Get started</span>
        <h1 className="font-display text-4xl tracking-tight mt-1 mb-8">Create account</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <Input label="Full name" required placeholder="Jordan Lee" />
          <Input label="Email" type="email" required placeholder="you@example.com" />
          <Input label="Password" type="password" required placeholder="At least 8 characters" />
          <Button type="submit" size="lg" disabled={submitting}>
            {submitting ? "Creating account…" : "Create account"}
          </Button>
        </form>

        <p className="text-sm text-ink-soft mt-8">
          Already have an account?{" "}
          <Link href="/login" className="text-ink underline">
            Sign in
          </Link>
        </p>

        <p className="text-xs text-ink-faint mt-10">
          This is a front-end preview. Accounts aren&apos;t stored yet — the CMS and auth backend are coming next.
        </p>
      </div>
    </div>
  );
}
