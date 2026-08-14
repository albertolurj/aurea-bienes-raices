"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();

  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    const message = encodeURIComponent(
      "Escribe tu correo electrónico y contraseña.",
    );

    redirect(`/admin/login?error=${message}`);
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    const message = encodeURIComponent(
      "El correo o la contraseña son incorrectos.",
    );

    redirect(`/admin/login?error=${message}`);
  }

  revalidatePath("/", "layout");
  redirect("/admin");
}