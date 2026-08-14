import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims ?? null;

  if (claims) {
    await supabase.auth.signOut();
  }

  return NextResponse.redirect(
    new URL("/admin/login", request.url),
    303,
  );
}