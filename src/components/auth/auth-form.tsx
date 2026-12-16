"use client";

import Link from "next/link";
import { useActionState, useState, type FormEvent } from "react";
import {
  loginAction,
  signupAction,
  type AuthActionState,
} from "@/app/(auth)/actions";

type AuthMode = "login" | "signup";
type AuthField = "email" | "password" | "confirmPassword";
type FormErrors = Partial<Record<AuthField, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const initialActionState: AuthActionState = {};

export function AuthForm({
  mode,
  callbackError = false,
}: {
  mode: AuthMode;
  callbackError?: boolean;
}) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const [clientErrors, setClientErrors] = useState<FormErrors>({});
  const [actionState, formAction, pending] = useActionState(
    mode === "signup" ? signupAction : loginAction,
    initialActionState,
  );
  const isSignup = mode === "signup";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");
    const nextErrors: FormErrors = {};

    if (!email) {
      nextErrors.email = "Enter your email address.";
    } else if (!emailPattern.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!password) {
      nextErrors.password = "Enter your password.";
    } else if (isSignup && password.length < 8) {
      nextErrors.password = "Use a password with at least 8 characters.";
    }

    if (isSignup && !confirmPassword) {
      nextErrors.confirmPassword = "Confirm your password.";
    } else if (isSignup && password !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setClientErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) event.preventDefault();
  }

  const inputClass =
    "mt-1.5 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-950 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";
  const serverErrors = actionState.fieldErrors;
  const emailError = clientErrors.email ?? serverErrors?.email;
  const passwordError = clientErrors.password ?? serverErrors?.password;
  const confirmPasswordError =
    clientErrors.confirmPassword ?? serverErrors?.confirmPassword;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950">
          {isSignup ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {isSignup
            ? "Create an account to keep your job search organized."
            : "Sign in to continue to your JobTrack workspace."}
        </p>
      </header>

      <form
        action={formAction}
        aria-busy={pending}
        className="space-y-5"
        onSubmit={handleSubmit}
        noValidate
      >
        <div>
          <label
            className="block text-sm font-medium text-slate-700"
            htmlFor={`${mode}-email`}
          >
            Email address
          </label>
          <input
            autoComplete="email"
            className={inputClass}
            id={`${mode}-email`}
            name="email"
            type="email"
            autoCapitalize="none"
            autoCorrect="off"
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? `${mode}-email-error` : undefined}
          />
          {emailError && (
            <p
              className="mt-1.5 text-sm text-red-700"
              id={`${mode}-email-error`}
              role="alert"
            >
              {emailError}
            </p>
          )}
        </div>

        <div>
          <label
            className="block text-sm font-medium text-slate-700"
            htmlFor={`${mode}-password`}
          >
            Password
          </label>
          <div className="relative mt-1.5">
            <input
              autoComplete={isSignup ? "new-password" : "current-password"}
              className={`${inputClass} pr-16`}
              id={`${mode}-password`}
              minLength={isSignup ? 8 : undefined}
              name="password"
              type={isPasswordVisible ? "text" : "password"}
              aria-invalid={Boolean(passwordError)}
              aria-describedby={
                passwordError ? `${mode}-password-error` : undefined
              }
            />
            <button
              aria-label={isPasswordVisible ? "Hide password" : "Show password"}
              aria-pressed={isPasswordVisible}
              className="absolute inset-y-0 right-1 my-1 min-w-14 rounded-lg px-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-1"
              onClick={() => setIsPasswordVisible((visible) => !visible)}
              type="button"
            >
              {isPasswordVisible ? "Hide" : "Show"}
            </button>
          </div>
          {passwordError && (
            <p
              className="mt-1.5 text-sm text-red-700"
              id={`${mode}-password-error`}
              role="alert"
            >
              {passwordError}
            </p>
          )}
        </div>

        {isSignup && (
          <div>
            <label
              className="block text-sm font-medium text-slate-700"
              htmlFor={`${mode}-confirm-password`}
            >
              Confirm password
            </label>
            <div className="relative mt-1.5">
              <input
                autoComplete="new-password"
                className={`${inputClass} pr-16`}
                id={`${mode}-confirm-password`}
                name="confirmPassword"
                type={isConfirmPasswordVisible ? "text" : "password"}
                aria-invalid={Boolean(confirmPasswordError)}
                aria-describedby={
                  confirmPasswordError
                    ? `${mode}-confirm-password-error`
                    : undefined
                }
              />
              <button
                aria-label={
                  isConfirmPasswordVisible
                    ? "Hide confirmation password"
                    : "Show confirmation password"
                }
                aria-pressed={isConfirmPasswordVisible}
                className="absolute inset-y-0 right-1 my-1 min-w-14 rounded-lg px-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-1"
                onClick={() =>
                  setIsConfirmPasswordVisible((visible) => !visible)
                }
                type="button"
              >
                {isConfirmPasswordVisible ? "Hide" : "Show"}
              </button>
            </div>
            {confirmPasswordError && (
              <p
                className="mt-1.5 text-sm text-red-700"
                id={`${mode}-confirm-password-error`}
                role="alert"
              >
                {confirmPasswordError}
              </p>
            )}
          </div>
        )}

        {callbackError && (
          <p
            aria-live="polite"
            className="rounded-xl bg-red-50 px-3 py-2.5 text-sm leading-5 text-red-800"
            role="alert"
          >
            We could not confirm your email link. Please try signing up again.
          </p>
        )}

        {actionState.message && (
          <p
            aria-live="polite"
            className={
              actionState.status === "confirmation"
                ? "rounded-xl bg-amber-50 px-3 py-2.5 text-sm leading-5 text-amber-900"
                : "rounded-xl bg-red-50 px-3 py-2.5 text-sm leading-5 text-red-800"
            }
            role={actionState.status === "confirmation" ? "status" : "alert"}
          >
            {actionState.message}
          </p>
        )}

        <button
          className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={pending}
          type="submit"
        >
          {pending
            ? isSignup
              ? "Creating account..."
              : "Signing in..."
            : isSignup
              ? "Create account"
              : "Sign in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        {isSignup ? "Already have an account?" : "New to JobTrack?"}{" "}
        <Link
          className="font-semibold text-indigo-700 hover:text-indigo-800 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          href={isSignup ? "/login" : "/signup"}
        >
          {isSignup ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </section>
  );
}
