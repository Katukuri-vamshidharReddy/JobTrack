import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const loginUrl = new URL("/login?error=auth_callback", request.url);

  if (process.env.NODE_ENV === "development") {
    console.info("Supabase auth callback received", {
      hasCode: Boolean(code),
    });
  }

  if (!code) return NextResponse.redirect(loginUrl);

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Supabase auth callback exchange failed", {
        name: error.name,
        code: error.code,
        message: error.message,
        status: error.status,
      });
    }

    return NextResponse.redirect(loginUrl);
  }

  revalidatePath("/", "layout");
  return NextResponse.redirect(new URL("/", request.url));
}
