import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Building2 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import PropertyForm from "./PropertyForm";

export default async function NewPropertyPage() {
  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims ?? null;

  if (!claims) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#f5f2ec] text-[#0d1c32]">
      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/admin" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#b9914e]">
              <Building2 className="h-5 w-5 text-[#b9914e]" />
            </span>

            <div>
              <p className="font-semibold tracking-[0.2em]">ÁUREA</p>
              <p className="text-[9px] tracking-[0.28em] text-[#b9914e]">
                ADMINISTRACIÓN
              </p>
            </div>
          </Link>

          <Link
            href="/admin/propiedades"
            className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-sm transition hover:border-[#b9914e] hover:text-[#b9914e]"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
        <p className="text-xs uppercase tracking-[0.28em] text-[#b9914e]">
          Catálogo administrativo
        </p>

        <h1 className="mt-3 text-4xl font-medium sm:text-5xl">
          Nueva propiedad
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
          Completa la información de la propiedad. Después agregaremos sus
          imágenes.
        </p>

        <PropertyForm />
      </div>
    </main>
  );
}