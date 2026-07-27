import Link from "next/link";
import Input from "@/components/ui/Input";
import SubmitButton from "@/components/auth/SubmitButton";
import { signIn } from "./actions";

export const metadata = { title: "Sign in — NextCart" };

export default function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string; message?: string; next?: string };
}) {
  return (
    <div className="container-page py-16 md:py-24 flex justify-center">
      <div className="w-full max-w-sm">
        <span className="font-mono text-xs uppercase tracking-widest2 text-signal">Welcome back</span>
        <h1 className="font-display text-4xl tracking-tight mt-1 mb-8">Sign in</h1>

        {searchParams.message && (
          <p className="mb-6 border border-line bg-surface px-4 py-3 text-sm text-ink-soft">
            {searchParams.message}
          </p>
        )}
        {searchParams.error && (
          <p className="mb-6 border border-signal px-4 py-3 text-sm text-signal-dark">
            {searchParams.error}
          </p>
        )}

        <form action={signIn} className="flex flex-col gap-5">
          <input type="hidden" name="next" value={searchParams.next ?? "/account"} />
          <Input label="Email" name="email" type="email" required placeholder="you@example.com" />
          <div>
            <Input label="Password" name="password" type="password" required placeholder="••••••••" />
            <Link href="/" className="text-xs text-ink-soft underline mt-2 inline-block">
              Forgot password?
            </Link>
          </div>
          <SubmitButton size="lg" pendingLabel="Signing in…">
            Sign in
          </SubmitButton>
        </form>

        <p className="text-sm text-ink-soft mt-8">
          New to NextCart?{" "}
          <Link href="/register" className="text-ink underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
