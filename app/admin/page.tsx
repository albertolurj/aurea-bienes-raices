import Link from "next/link";
import { redirect } from "next/navigation";
import { Building2, ExternalLink, House, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims ?? null;

  if (!claims) {
    redirect("/admin/login");
  }

  const { count: totalProperties } = await supabase
    .from("properties")
    .select("*", {
      count: "exact",
      head: true,
    });

  const { count: publishedProperties } = await supabase
    .from("properties")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("is_published", true);

  const email =
    typeof claims.email === "string" ? claims.email : "Administrador";

  return (
    <main className="min-h-screen bg-[#f7f4ee] text-[#0d1c32]">
      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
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

          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm transition hover:border-[#b9914e] hover:text-[#b9914e]"
            >
              <LogOut className="h-4 w-4" />
              Cerrar sesión
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <p className="text-xs uppercase tracking-[0.28em] text-[#b9914e]">
          Panel administrativo
        </p>

        <h1 className="mt-3 text-4xl font-medium">
          Bienvenido a Áurea
        </h1>

        <p className="mt-2 text-slate-500">{email}</p>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-black/10 bg-white p-7">
            <House className="h-7 w-7 text-[#b9914e]" />
            <p className="mt-8 text-4xl font-medium">
              {totalProperties ?? 0}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Propiedades registradas
            </p>
          </article>

          <article className="rounded-3xl border border-black/10 bg-[#0d1c32] p-7 text-white">
            <House className="h-7 w-7 text-[#d8b66e]" />
            <p className="mt-8 text-4xl font-medium">
              {publishedProperties ?? 0}
            </p>
            <p className="mt-1 text-sm text-white/60">
              Propiedades publicadas
            </p>
          </article>
        </section>

        <div className="mt-8 flex flex-wrap gap-4">
            <Link
            href="/admin/propiedades"
            className="flex items-center gap-2 rounded-full bg-[#b9914e] px-6 py-3 text-sm text-white transition hover:bg-[#0d1c32]"
            >
            <House className="h-4 w-4" />
            Administrar propiedades
            </Link>
          <Link
            href="/propiedades"
            target="_blank"
            className="flex items-center gap-2 rounded-full bg-[#0d1c32] px-6 py-3 text-sm text-white transition hover:bg-[#b9914e]"
          >
            Ver catálogo público
            <ExternalLink className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}