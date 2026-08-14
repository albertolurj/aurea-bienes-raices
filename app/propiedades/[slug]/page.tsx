import { createClient } from "@/lib/supabase/server";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  Car,
  Check,
  Home,
  MapPin,
  MessageCircle,
  Ruler,
} from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PropertyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

type Property = {
  id: string;
  title: string;
  slug: string;
  description: string;
  operation_type: "sale" | "rent";
  property_type: "house" | "apartment" | "land" | "commercial";
  price: number;
  currency: string;
  city: string;
  state: string;
  neighborhood: string | null;
  address: string | null;
  bedrooms: number;
  bathrooms: number;
  parking_spaces: number;
  construction_m2: number | null;
  land_m2: number | null;
  amenities: string[];
  cover_image_url: string | null;
  status: "available" | "sold" | "rented";
};

type PropertyImage = {
  id: string;
  image_url: string;
  alt_text: string | null;
  display_order: number;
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

const statusLabels = {
  available: "Disponible",
  sold: "Vendida",
  rented: "Rentada",
};

export async function generateMetadata({
  params,
}: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from("properties")
    .select("title, description, cover_image_url")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (!data) {
    return {
      title: "Propiedad no encontrada",
    };
  }

  return {
    title: data.title,
    description: data.description,
    openGraph: {
      title: data.title,
      description: data.description,
      images: data.cover_image_url
        ? [data.cover_image_url]
        : [],
    },
  };
}

export default async function PropertyPage({
  params,
}: PropertyPageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("properties")
    .select(`
      id,
      title,
      slug,
      description,
      operation_type,
      property_type,
      price,
      currency,
      city,
      state,
      neighborhood,
      address,
      bedrooms,
      bathrooms,
      parking_spaces,
      construction_m2,
      land_m2,
      amenities,
      cover_image_url,
      status
    `)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error || !data) {
    notFound();
  }

  const property = data as Property;

  const { data: galleryData } = await supabase
    .from("property_images")
    .select(`
      id,
      image_url,
      alt_text,
      display_order
    `)
    .eq("property_id", property.id)
    .order("display_order", {
      ascending: true,
    });

  const gallery = (galleryData ?? []) as PropertyImage[];

  const formattedPrice = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: property.currency,
    maximumFractionDigits: 0,
  }).format(Number(property.price));

  const displayedPrice =
    property.operation_type === "rent"
      ? `${formattedPrice} / mes`
      : formattedPrice;

  const location = [
    property.neighborhood,
    property.city,
    property.state,
  ]
    .filter(Boolean)
    .join(", ");

  const whatsappMessage = encodeURIComponent(
    `Hola, me interesa recibir información sobre la propiedad: ${property.title}`,
  );

  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#16233b]">
      <header className="border-b border-white/10 bg-[#091426] px-6 py-5 text-white md:px-16">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d1b477]/60 font-semibold text-[#d1b477]">
              A
            </span>

            <span>
              <span className="block font-semibold tracking-[0.22em]">
                ÁUREA
              </span>

              <span className="block text-[8px] tracking-[0.3em] text-[#d1b477]">
                BIENES RAÍCES
              </span>
            </span>
          </a>

          <a
            href="/propiedades"
            className="flex items-center gap-2 text-sm text-white/70 transition hover:text-[#d1b477]"
          >
            <ArrowLeft size={17} />
            <span className="hidden sm:inline">
              Volver al catálogo
            </span>
          </a>
        </div>
      </header>

      <section className="px-6 pb-10 pt-8 md:px-16 md:pb-16 md:pt-12">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-7 flex flex-wrap gap-3">
            <span className="rounded-full bg-[#16233b] px-4 py-2 text-xs font-medium text-white">
              {operationLabels[property.operation_type]}
            </span>

            <span className="rounded-full border border-[#d1b477] px-4 py-2 text-xs font-medium text-[#8f713d]">
              {propertyTypeLabels[property.property_type]}
            </span>

            <span className="rounded-full bg-[#e8f3e9] px-4 py-2 text-xs font-medium text-[#27723b]">
              {statusLabels[property.status]}
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="flex items-center gap-2 text-sm text-[#6d737d]">
                <MapPin size={16} className="text-[#ad8c51]" />
                {location}
              </p>

              <h1 className="mt-4 max-w-5xl text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">
                {property.title}
              </h1>
            </div>

            <div className="lg:text-right">
              <p className="text-xs uppercase tracking-[0.2em] text-[#7a7f88]">
                Precio
              </p>

              <p className="mt-2 text-3xl font-semibold text-[#ad8c51] md:text-4xl">
                {displayedPrice}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-16">
        <div className="mx-auto max-w-[1500px]">
          <div
            className="min-h-[500px] rounded-[2rem] bg-[#d8d3ca] bg-cover bg-center md:min-h-[680px]"
            style={
              property.cover_image_url
                ? {
                    backgroundImage: `url(${property.cover_image_url})`,
                  }
                : undefined
            }
          />

          {gallery.length > 0 && (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((image) => (
                <div
                  key={image.id}
                  role="img"
                  aria-label={
                    image.alt_text ??
                    `Fotografía de ${property.title}`
                  }
                  className="min-h-[260px] rounded-3xl bg-[#d8d3ca] bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${image.image_url})`,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="px-6 py-20 md:px-16 md:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[1fr_420px] lg:gap-24">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#ad8c51]" />

              <p className="text-xs uppercase tracking-[0.3em] text-[#ad8c51]">
                Conoce la propiedad
              </p>
            </div>

            <h2 className="mt-6 text-3xl font-medium md:text-5xl">
              Un espacio pensado para tu próxima etapa
            </h2>

            <p className="mt-7 max-w-3xl whitespace-pre-line text-lg leading-9 text-[#646b75]">
              {property.description}
            </p>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {property.bedrooms > 0 && (
                <Feature
                  icon={<BedDouble size={22} />}
                  label="Recámaras"
                  value={String(property.bedrooms)}
                />
              )}

              {property.bathrooms > 0 && (
                <Feature
                  icon={<Bath size={22} />}
                  label="Baños"
                  value={String(property.bathrooms)}
                />
              )}

              {property.parking_spaces > 0 && (
                <Feature
                  icon={<Car size={22} />}
                  label="Estacionamientos"
                  value={String(property.parking_spaces)}
                />
              )}

              {property.construction_m2 !== null && (
                <Feature
                  icon={<Building2 size={22} />}
                  label="Construcción"
                  value={`${Number(property.construction_m2)} m²`}
                />
              )}

              {property.land_m2 !== null && (
                <Feature
                  icon={<Ruler size={22} />}
                  label="Terreno"
                  value={`${Number(property.land_m2)} m²`}
                />
              )}

              <Feature
                icon={<Home size={22} />}
                label="Tipo"
                value={propertyTypeLabels[property.property_type]}
              />
            </div>

            {property.amenities.length > 0 && (
              <div className="mt-14">
                <h2 className="text-3xl font-medium">
                  Características y amenidades
                </h2>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 rounded-2xl bg-white p-4"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eee6d5] text-[#ad8c51]">
                        <Check size={16} />
                      </span>

                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="h-fit rounded-[2rem] bg-[#16233b] p-8 text-white lg:sticky lg:top-28 md:p-10">
            <p className="text-xs uppercase tracking-[0.25em] text-[#d1b477]">
              Solicita información
            </p>

            <h2 className="mt-4 text-3xl font-medium">
              ¿Te interesa esta propiedad?
            </h2>

            <p className="mt-5 leading-7 text-white/60">
              Comunícate con nosotros para resolver tus dudas o agendar una
              visita.
            </p>

            <a
              href={`https://wa.me/?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center gap-3 rounded-full bg-[#25d366] px-6 py-4 font-medium text-[#10251a] transition hover:bg-[#55e683]"
            >
              <MessageCircle size={19} />
              Contactar por WhatsApp
            </a>

            <a
              href="/#contacto"
              className="mt-4 flex items-center justify-center rounded-full border border-white/20 px-6 py-4 font-medium transition hover:border-[#d1b477] hover:text-[#d1b477]"
            >
              Enviar una solicitud
            </a>

            {property.address && (
              <div className="mt-8 border-t border-white/10 pt-7">
                <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                  Ubicación
                </p>

                <p className="mt-2 flex gap-3 text-sm leading-6 text-white/70">
                  <MapPin
                    size={17}
                    className="mt-0.5 shrink-0 text-[#d1b477]"
                  />

                  {property.address}
                </p>
              </div>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}

function Feature({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-[#ded9cf] bg-white p-5">
      <div className="text-[#ad8c51]">{icon}</div>

      <p className="mt-5 text-xs uppercase tracking-[0.15em] text-[#7a7f88]">
        {label}
      </p>

      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}