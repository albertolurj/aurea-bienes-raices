import { ArrowRight, Building2, LockKeyhole, Mail } from "lucide-react";
import { login } from "./actions";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

export default async function AdminLoginPage({
  searchParams,
}: LoginPageProps) {
  const { error } = await searchParams;

  return (
    <main className="min-h-screen bg-[#081426] px-5 py-10 text-white">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d1c32] shadow-2xl lg:grid-cols-[1.1fr_0.9fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-[#10213b] p-12 lg:flex">
          <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#caa45d]/10 blur-3xl" />
          <div className="absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

          <a
            href="/"
            className="relative z-10 flex w-fit items-center gap-3"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d8b66e]/60">
              <Building2 className="h-5 w-5 text-[#d8b66e]" />
            </span>

            <span>
              <span className="block text-lg font-semibold tracking-[0.24em]">
                ÁUREA
              </span>
              <span className="block text-[10px] tracking-[0.32em] text-[#d8b66e]">
                BIENES RAÍCES
              </span>
            </span>
          </a>

          <div className="relative z-10 max-w-lg">
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#d8b66e]">
              Panel administrativo
            </p>

            <h1 className="text-5xl font-light leading-tight">
              Gestiona las propiedades de{" "}
              <span className="font-serif italic text-[#d8b66e]">Áurea</span>
            </h1>

            <p className="mt-6 max-w-md leading-7 text-white/60">
              Publica, actualiza y organiza el catálogo de propiedades desde un
              espacio privado y seguro.
            </p>
          </div>

          <p className="relative z-10 text-sm text-white/40">
            Áurea Bienes Raíces · Ciudad Victoria
          </p>
        </section>

        <section className="flex items-center bg-[#f7f4ee] px-6 py-12 text-[#0d1c32] sm:px-12 lg:px-16">
          <div className="mx-auto w-full max-w-md">
            <a href="/" className="mb-12 flex items-center gap-3 lg:hidden">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#b9914e]">
                <Building2 className="h-5 w-5 text-[#b9914e]" />
              </span>

              <span className="font-semibold tracking-[0.2em]">ÁUREA</span>
            </a>

            <p className="text-xs uppercase tracking-[0.28em] text-[#b9914e]">
              Acceso exclusivo
            </p>

            <h2 className="mt-4 text-4xl font-medium">
              Bienvenido de nuevo
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Ingresa con la cuenta administradora que creaste en Supabase.
            </p>

            {error && (
              <div className="mt-7 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <form action={login} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Correo electrónico
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 transition focus-within:border-[#b9914e] focus-within:ring-4 focus-within:ring-[#b9914e]/10">
                  <Mail className="h-5 w-5 text-slate-400" />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="administrador@aurea.com"
                    className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium"
                >
                  Contraseña
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 transition focus-within:border-[#b9914e] focus-within:ring-4 focus-within:ring-[#b9914e]/10">
                  <LockKeyhole className="h-5 w-5 text-slate-400" />

                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    autoComplete="current-password"
                    placeholder="Escribe tu contraseña"
                    className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-[#0d1c32] font-medium text-white transition hover:bg-[#b9914e]"
              >
                Iniciar sesión
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>

            <a
              href="/"
              className="mt-8 block text-center text-sm text-slate-500 transition hover:text-[#b9914e]"
            >
              Volver al sitio principal
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}