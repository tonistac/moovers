"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/admin/actions";

const inputClasses =
  "w-full rounded-md border border-charcoal-100 px-4 py-3 text-base text-charcoal-900 focus:border-charcoal-500 focus:outline-none focus:ring-2 focus:ring-charcoal-500/30";
const labelClasses = "block text-sm font-medium text-charcoal-900 mb-1.5";

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    login,
    undefined
  );

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-16">
      <div className="w-full rounded-lg border border-charcoal-100 p-8">
        <h1 className="text-2xl font-bold text-charcoal-900">Admin Login</h1>
        <form action={formAction} className="mt-6 space-y-5">
          <div>
            <label htmlFor="email" className={labelClasses}>
              Email
            </label>
            <input id="email" name="email" type="email" required className={inputClasses} />
          </div>
          <div>
            <label htmlFor="password" className={labelClasses}>
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className={inputClasses}
            />
          </div>
          {state?.error && (
            <p className="text-sm text-red-600" role="alert">
              {state.error}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-md bg-coral-500 px-6 py-3 font-semibold text-charcoal-900 hover:bg-coral-600 disabled:opacity-60"
          >
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
