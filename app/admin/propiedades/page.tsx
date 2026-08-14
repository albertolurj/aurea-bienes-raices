import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  Eye,
  EyeOff,
  House,
  MapPin,
  Plus,
  Star,
  Pencil,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";

type Property = {
  id: string;
  title: string;
  slug: string;
  operation_type: string;
  property_type: string;
  price: number;
  currency: string;
  city: string;
  state: string;
  neighborhood: string | null;
  cover_image_url: string | null;
  status: string;
  is_published: boolean;
  is_featured: boolean;
  created_at: string;
};

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

function getOperationLabel(operation: string) {
  const labels: Record<string, string> = {
    sale: "Venta",
    rent: "Renta",
    venta: "Venta",
    renta: "Renta",
  };

  return labels[operation.toLowerCase()] ?? operation;
}

function getPropertyTypeLabel(type: string) {
  const labels: Record<string, string> = {
    house: "Casa",
    apartment: "Departamento",
    land: "Terreno",
    commercial: "Local comercial",
    casa: "Casa",
    departamento: "Departamento",
    terreno: "Terreno",
    local_comercial: "Local comercial",
  };

  return labels[type.toLowerCase()] ?? type;
}

function getStatusLabel(status: string) {
  const labels: Record<string, string> = {
    available: "Disponible",
    sold: "Vendida",
    rented: "Rentada",
    reserved: "Reservada",
  };

  return labels[status.toLowerCase()] ?? status;
}

export default async function AdminPropertiesPage() {
  const supabase = await createClient();

  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims ?? null;

  if (!claims) {
    redirect("/admin/login");
  }

  const { data, error } = await supabase
    .from("properties")
    .select(
      `
        id,
        title,
        slug,
        operation_type,
        property_type,
        price,
        currency,
        city,
        state,
        neighborhood,
        cover_image_url,
        status,
        is_published,
        is_featured,
        created_at
      `,
    )
    .order("created_at", { ascending: false });

  const properties = (data ?? []) as Property[];

  const publishedCount = properties.filter(
    (property) => property.is_published,
  ).length;

  const draftCount = properties.filter(
    (property) => !property.is_published,
  ).length;

  const featuredCount = properties.filter(
    (property) => property.is_featured,
  ).length;

  return (
    <main className="min-h-screen bg-[#f5f2ec] text-[#0d1c32]">
      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-5 sm:px-8">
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
            href="/admin"
            className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-sm transition hover:border-[#b9914e] hover:text-[#b9914e]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Volver al panel</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#b9914e]">
              Catálogo administrativo
            </p>

            <h1 className="mt-3 text-4xl font-medium sm:text-5xl">
              Propiedades
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
              Consulta y administra las propiedades registradas en Áurea Bienes
              Raíces.
            </p>
          </div>

          <Link
            href="/admin/propiedades/nueva"
            className="flex items-center gap-2 rounded-full bg-[#0d1c32] px-6 py-3 text-sm text-white transition hover:bg-[#b9914e]"
            >
            <Plus className="h-4 w-4" />
            Nueva propiedad
            </Link>
        </div>

        <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-3xl border border-black/10 bg-white p-6">
            <House className="h-6 w-6 text-[#b9914e]" />
            <p className="mt-6 text-3xl font-medium">{properties.length}</p>
            <p className="mt-1 text-sm text-slate-500">Total registradas</p>
          </article>

          <article className="rounded-3xl border border-black/10 bg-white p-6">
            <Eye className="h-6 w-6 text-emerald-600" />
            <p className="mt-6 text-3xl font-medium">{publishedCount}</p>
            <p className="mt-1 text-sm text-slate-500">Publicadas</p>
          </article>

          <article className="rounded-3xl border border-black/10 bg-white p-6">
            <EyeOff className="h-6 w-6 text-slate-400" />
            <p className="mt-6 text-3xl font-medium">{draftCount}</p>
            <p className="mt-1 text-sm text-slate-500">Borradores</p>
          </article>

          <article className="rounded-3xl bg-[#0d1c32] p-6 text-white">
            <Star className="h-6 w-6 text-[#d8b66e]" />
            <p className="mt-6 text-3xl font-medium">{featuredCount}</p>
            <p className="mt-1 text-sm text-white/60">Destacadas</p>
          </article>
        </section>

        {error && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
            No fue posible cargar las propiedades: {error.message}
          </div>
        )}

        {!error && properties.length === 0 && (
          <section className="mt-8 rounded-[2rem] border border-dashed border-black/20 bg-white px-6 py-20 text-center">
            <House className="mx-auto h-10 w-10 text-[#b9914e]" />

            <h2 className="mt-5 text-2xl font-medium">
              Todavía no hay propiedades
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Cuando registremos la primera propiedad aparecerá en este
              apartado.
            </p>
          </section>
        )}

        {!error && properties.length > 0 && (
          <section className="mt-8 overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-sm">
            <div className="hidden grid-cols-[minmax(300px,2fr)_1fr_1fr_140px] gap-5 border-b border-black/10 bg-[#0d1c32] px-6 py-4 text-xs uppercase tracking-wider text-white/60 lg:grid">
              <span>Propiedad</span>
              <span>Operación</span>
              <span>Estado</span>
              <span>Registro</span>
            </div>

            <div className="divide-y divide-black/10">
              {properties.map((property) => (
                <article
                  key={property.id}
                  className="grid gap-5 px-5 py-5 transition hover:bg-[#faf8f4] sm:px-6 lg:grid-cols-[minmax(300px,2fr)_1fr_1fr_140px] lg:items-center"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl bg-slate-100">
                      {property.cover_image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={property.cover_image_url}
                          alt={property.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <House className="h-6 w-6 text-slate-300" />
                        </div>
                      )}

                      {property.is_featured && (
                        <span
                          title="Propiedad destacada"
                          className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#d8b66e] text-[#0d1c32]"
                        >
                          <Star className="h-3.5 w-3.5 fill-current" />
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="mb-2 flex flex-wrap gap-2">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider ${
                            property.is_published
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {property.is_published ? "Publicada" : "Borrador"}
                        </span>

                        <span className="rounded-full bg-[#0d1c32] px-2.5 py-1 text-[10px] text-white">
                          {getPropertyTypeLabel(property.property_type)}
                        </span>
                      </div>

                      <h2 className="truncate text-lg font-medium">
                        {property.title}
                      </h2>

                      <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-slate-500">
                        <MapPin className="h-3.5 w-3.5 text-[#b9914e]" />
                        {property.neighborhood
                          ? `${property.neighborhood}, ${property.city}`
                          : property.city}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400 lg:hidden">
                      Operación
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      {getOperationLabel(property.operation_type)}
                    </p>

                    <p className="mt-1 text-sm font-semibold text-[#b9914e]">
                      {formatPrice(property.price, property.currency)}
                      {property.operation_type.toLowerCase() === "rent" ||
                      property.operation_type.toLowerCase() === "renta"
                        ? " / mes"
                        : ""}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400 lg:hidden">Estado</p>

                    <p className="mt-1 text-sm font-medium">
                      {getStatusLabel(property.status)}
                    </p>

                    {property.is_published && (
                      <Link
                        href={`/propiedades/${property.slug}`}
                        target="_blank"
                        className="mt-2 inline-flex items-center gap-1 text-xs text-[#b9914e] transition hover:text-[#0d1c32]"
                      >
                        Ver publicación
                        <Eye className="h-3.5 w-3.5" />
                      </Link>
                      
                    )}
                    <Link
                    href={`/admin/propiedades/${property.id}/editar`}
                    className="mt-2 flex w-fit items-center gap-1 text-xs text-[#0d1c32] transition hover:text-[#b9914e]"
                    >
                    <Pencil className="h-3.5 w-3.5" />
                    Editar propiedad
                    </Link>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400 lg:hidden">Registro</p>

                    <p className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {formatDate(property.created_at)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}