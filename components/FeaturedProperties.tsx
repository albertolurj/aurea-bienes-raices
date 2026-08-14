import { createClient } from "@/lib/supabase/server";
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  MapPin,
  Ruler,
} from "lucide-react";

type Property = {
  id: string;
  title: string;
  slug: string;
  operation_type: "sale" | "rent";
  property_type: "house" | "apartment" | "land" | "commercial";
  price: number;
  currency: string;
  city: string;
  neighborhood: string | null;
  bedrooms: number;
  bathrooms: number;
  construction_m2: number | null;
  land_m2: number | null;
  cover_image_url: string | null;
  status: "available" | "sold" | "rented";
};

const operationLabels = {
  sale: "Venta",
  rent: "Renta",
};

const propertyTypeLabels = {
  house: "Casa",
  apartment: "Departamento",
  land: "Terreno",
  commercial: "Local comercial",
};

const statusConfiguration = {
  available: {
    label: "Disponible",
    className: "bg-emerald-600 text-white",
  },
  sold: {
    label: "Vendida",
    className: "bg-[#b45309] text-white",
  },
  rented: {
    label: "Rentada",
    className: "bg-[#44546f] text-white",
  },
};

function formatPrice(property: Property) {
  const formattedPrice = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: property.currency,
    maximumFractionDigits: 0,
  }).format(Number(property.price));

  if (property.operation_type === "rent") {
    return `${formattedPrice} / mes`;
  }

  return formattedPrice;
}

export default async function FeaturedProperties() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("properties")
    .select(`
      id,
      title,
      slug,
      operation_type,
      property_type,
      price,
      currency,
      city,
      neighborhood,
      bedrooms,
      bathrooms,
      construction_m2,
      land_m2,
      cover_image_url,
      status
    `)
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("created_at", {
      ascending: false,
    })
    .limit(6);

  if (error) {
    console.error("Error loading properties:", error);

    return (
      <section
        id="propiedades"
        className="bg-[#f7f5f0] px-6 pb-24 pt-40 md:px-16"
      >
        <div className="mx-auto max-w-[1500px] rounded-3xl border border-red-200 bg-red-50 p-8 text-red-900">
          No fue posible cargar las propiedades en este momento.
        </div>
      </section>
    );
  }

  const properties = (data ?? []) as Property[];

  return (
    <section
      id="propiedades"
      className="bg-[#f7f5f0] px-6 pb-24 pt-40 text-[#16233b] md:px-16"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#ad8c51]" />

              <p className="text-xs uppercase tracking-[0.3em] text-[#ad8c51]">
                Propiedades destacadas
              </p>
            </div>

            <h2 className="max-w-3xl text-4xl font-medium leading-tight tracking-[-0.03em] md:text-6xl">
              Espacios excepcionales,
              <span className="font-serif italic text-[#ad8c51]">
                {" "}
                cuidadosamente seleccionados
              </span>
            </h2>
          </div>

          <a
            href="/propiedades"
            className="group flex w-fit items-center gap-3 border-b border-[#16233b] pb-2 text-sm font-medium"
          >
            Explorar todo el catálogo

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

        {properties.length === 0 ? (
          <div className="rounded-3xl border border-[#ded9cf] bg-white p-10 text-center">
            <h3 className="text-2xl font-semibold">
              Próximamente nuevas propiedades
            </h3>

            <p className="mt-3 text-[#6d737d]">
              Estamos preparando nuevas opciones para ti.
            </p>
          </div>
        ) : (
          <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
            {properties.map((property) => {
              const area =
                property.construction_m2 ?? property.land_m2 ?? 0;

              const location = property.neighborhood
                ? `${property.neighborhood}, ${property.city}`
                : property.city;

              const status = statusConfiguration[property.status];
              const isUnavailable = property.status !== "available";

              return (
                <article key={property.id} className="group">
                  <div className="relative h-[360px] overflow-hidden rounded-[1.5rem] bg-[#ded9cf]">
                    {property.cover_image_url && (
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                        style={{
                          backgroundImage: `url(${property.cover_image_url})`,
                        }}
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
                    {isUnavailable && (
                        <div className="absolute inset-0 bg-[#071224]/25" />
                    )}

                    <div className="absolute left-5 top-5 flex gap-2">
                      <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#16233b] shadow-sm">
                        {operationLabels[property.operation_type]}
                      </span>

                      <span className="rounded-full border border-white/40 bg-[#16233b]/80 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                        {propertyTypeLabels[property.property_type]}
                      </span>
                    </div>
                    <span
                    className={`absolute bottom-5 left-5 rounded-full px-4 py-2 text-xs font-medium shadow-lg ${status.className}`}
                    >
                    {status.label}
                    </span>

                    <a
                      href={`/propiedades/${property.slug}`}
                      aria-label={`Solicitar información sobre ${property.title}`}
                      className="absolute bottom-5 right-5 flex h-12 w-12 translate-y-2 items-center justify-center rounded-full bg-white text-[#16233b] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      <ArrowUpRight size={20} />
                    </a>
                  </div>

                  <div className="px-1 pt-6">
                    <div className="flex items-center gap-2 text-sm text-[#777c84]">
                      <MapPin
                        size={15}
                        className="shrink-0 text-[#ad8c51]"
                      />

                      <span>{location}</span>
                    </div>

                    <div className="mt-3 flex items-start justify-between gap-5">
                      <h3 className="max-w-[65%] text-2xl font-medium leading-tight transition-colors group-hover:text-[#ad8c51]">
                        {property.title}
                      </h3>

                      <p className="text-right text-lg font-semibold text-[#ad8c51]">
                        {formatPrice(property)}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#dcd7cd] pt-5 text-sm text-[#696f78]">
                      {property.bedrooms > 0 && (
                        <span className="flex items-center gap-2">
                          <BedDouble size={17} />
                          {property.bedrooms}
                          <span className="hidden sm:inline">
                            recámaras
                          </span>
                        </span>
                      )}

                      {property.bathrooms > 0 && (
                        <span className="flex items-center gap-2">
                          <Bath size={17} />
                          {property.bathrooms}
                          <span className="hidden sm:inline">
                            baños
                          </span>
                        </span>
                      )}

                      {area > 0 && (
                        <span className="flex items-center gap-2">
                          <Ruler size={17} />
                          {Number(area)} m²
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-16 flex justify-center">
          <a
            href="/propiedades"
            className="group flex items-center gap-3 rounded-full bg-[#16233b] px-8 py-4 font-medium text-white transition hover:bg-[#ad8c51]"
          >
            Ver todas las propiedades

            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}