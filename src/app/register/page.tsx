import Link from "next/link";
import Input from "@/components/ui/Input";
import SubmitButton from "@/components/auth/SubmitButton";
import { signUp } from "./actions";

export const metadata = { title: "Create account — NextCart" };

export default function RegisterPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  return (
    <div className="container-page py-16 md:py-24 flex justify-center">
      <div className="w-full max-w-sm">
        <span className="font-mono text-xs uppercase tracking-widest2 text-signal">Get started</span>
        <h1 className="font-display text-4xl tracking-tight mt-1 mb-8">Create account</h1>

        {searchParams.error && (
          <p className="mb-6 border border-signal px-4 py-3 text-sm text-signal-dark">
            {searchParams.error}
          </p>
        )}

        <form action={signUp} className="flex flex-col gap-5">
          <Input label="Full name" name="full_name" required placeholder="Jordan Lee" />
          <Input label="Email" name="email" type="email" required placeholder="you@example.com" />
          <Input label="Password" name="password" type="password" required minLength={6} placeholder="At least 6 characters" />
          <SubmitButton size="lg" pendingLabel="Creating account…">
            Create account
          </SubmitButton>
        </form>

        <p className="text-sm text-ink-soft mt-8">
          Already have an account?{" "}
          <Link href="/login" className="text-ink underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
