"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type AuthField = "email" | "password" | "confirmPassword";

export type AuthActionState = {
  fieldErrors?: Partial<Record<AuthField, string>>;
  message?: string;
  status?: "error" | "confirmation";
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getStringField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function validateEmail(email: string) {
  if (!email) return "Enter your email address.";
  if (!emailPattern.test(email)) return "Enter a valid email address.";
  return undefined;
}

function getEmailRedirectTo(origin: string | null) {
  if (!origin) return null;

  try {
    const url = new URL(origin);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return new URL("/auth/callback", url.origin).toString();
  } catch {
    return null;
  }
}

export async function loginAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = getStringField(formData, "email").trim().toLowerCase();
  const password = getStringField(formData, "password");
  const fieldErrors: AuthActionState["fieldErrors"] = {};

  const emailError = validateEmail(email);
  if (emailError) fieldErrors.email = emailError;
  if (!password) fieldErrors.password = "Enter your password.";

  if (Object.keys(fieldErrors).length > 0) return { fieldErrors };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return {
      status: "error",
      message: "We couldn't sign you in with those details. Check and try again.",
    };
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function signupAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = getStringField(formData, "email").trim().toLowerCase();
  const password = getStringField(formData, "password");
  const confirmPassword = getStringField(formData, "confirmPassword");
  const fieldErrors: AuthActionState["fieldErrors"] = {};

  const emailError = validateEmail(email);
  if (emailError) fieldErrors.email = emailError;
  if (password.length < 8) {
    fieldErrors.password = "Use a password with at least 8 characters.";
  }
  if (!confirmPassword) {
    fieldErrors.confirmPassword = "Confirm your password.";
  } else if (password !== confirmPassword) {
    fieldErrors.confirmPassword = "Passwords do not match.";
  }

  if (Object.keys(fieldErrors).length > 0) return { fieldErrors };

  const origin = (await headers()).get("origin");
  const emailRedirectTo = getEmailRedirectTo(origin);
  if (!emailRedirectTo) {
    return {
      status: "error",
      message: "Sign-up is temporarily unavailable. Please try again.",
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo },
  });

  if (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Supabase signup failed", {
        code: error.code,
        message: error.message,
        status: error.status,
      });
    }

    return {
      status: "error",
      message: "We couldn't create your account. Check your details and try again.",
    };
  }

  if (data.session) {
    revalidatePath("/", "layout");
    redirect("/");
  }

  return {
    status: "confirmation",
    message:
      "If registration can proceed, check your email for a confirmation link.",
  };
}
