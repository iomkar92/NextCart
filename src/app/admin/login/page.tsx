import { signIn, signUp } from "./actions";

export default function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string; message?: string; next?: string };
}) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="text-xs uppercase tracking-widest text-neutral-500">NextCart</p>
          <h1 className="mt-1 text-2xl font-semibold">CMS sign in</h1>
        </div>

        {searchParams.error && (
          <p className="mb-4 rounded-md border border-orange-600/40 bg-orange-600/5 px-3 py-2 text-sm text-orange-600">
            {searchParams.error}
          </p>
        )}
        {searchParams.message && (
          <p className="mb-4 rounded-md border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm">
            {searchParams.message}
          </p>
        )}

        <form action={signIn} className="card space-y-4">
          <input type="hidden" name="next" value={searchParams.next || "/admin"} />
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input className="input" id="email" name="email" type="email" required />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input className="input" id="password" name="password" type="password" required />
          </div>
          <button className="btn-primary w-full" type="submit">Sign in</button>
        </form>

        <details className="mt-6">
          <summary className="cursor-pointer text-sm text-neutral-500">
            Need an account?
          </summary>
          <form action={signUp} className="card mt-3 space-y-4">
            <div>
              <label className="label" htmlFor="full_name">Full name</label>
              <input className="input" id="full_name" name="full_name" type="text" />
            </div>
            <div>
              <label className="label" htmlFor="signup_email">Email</label>
              <input className="input" id="signup_email" name="email" type="email" required />
            </div>
            <div>
              <label className="label" htmlFor="signup_password">Password</label>
              <input className="input" id="signup_password" name="password" type="password" required minLength={6} />
            </div>
            <button className="btn-secondary w-full" type="submit">Create account</button>
            <p className="text-xs text-neutral-500">
              New accounts start as customers. An existing admin has to
              promote you before you can access the CMS.
            </p>
          </form>
        </details>
      </div>
    </main>
  );
}
