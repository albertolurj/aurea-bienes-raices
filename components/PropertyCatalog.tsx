"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bath,
  BedDouble,
  Building2,
  MapPin,
  Ruler,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

export type CatalogProperty = {
  id: string;
  title: string;
  slug: string;
  description: string;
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

type PropertyCatalogProps = {
  initialProperties: CatalogProperty[];
};

export default function PropertyCatalog({
  initialProperties,
}: PropertyCatalogProps) {
  const [search, setSearch] = useState("");
  const [operation, setOperation] = useState("all");
  const [propertyType, setPropertyType] = useState("all");

  const filteredProperties = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return initialProperties.filter((property) => {
      const matchesSearch =
        normalizedSearch === "" ||
        property.title.toLowerCase().includes(normalizedSearch) ||
        property.city.toLowerCase().includes(normalizedSearch) ||
        property.neighborhood
          ?.toLowerCase()
          .includes(normalizedSearch);

      const matchesOperation =
        operation === "all" ||
        property.operation_type === operation;

      const matchesPropertyType =
        propertyType === "all" ||
        property.property_type === propertyType;

      return (
        matchesSearch &&
        matchesOperation &&
        matchesPropertyType
      );
    });
  }, [initialProperties, operation, propertyType, search]);

  const hasActiveFilters =
    search !== "" ||
    operation !== "all" ||
    propertyType !== "all";

  function clearFilters() {
    setSearch("");
    setOperation("all");
    setPropertyType("all");
  }

  function formatPrice(property: CatalogProperty) {
    const price = new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: property.currency,
      maximumFractionDigits: 0,
    }).format(Number(property.price));

    return property.operation_type === "rent"
      ? `${price} / mes`
      : price;
  }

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
            href="/"
            className="flex items-center gap-2 text-sm text-white/70 transition hover:text-[#d1b477]"
          >
            <ArrowLeft size={17} />
            <span className="hidden sm:inline">Volver al inicio</span>
          </a>
        </div>
      </header>

      <section className="bg-[#101c31] px-6 pb-32 pt-20 text-white md:px-16 md:pb-40 md:pt-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#d1b477]" />

            <p className="text-xs uppercase tracking-[0.3em] text-[#d1b477]">
              Catálogo inmobiliario
            </p>
          </div>

          <h1 className="mt-6 max-w-4xl text-5xl font-medium leading-tight tracking-[-0.04em] md:text-7xl">
            Encuentra una propiedad que se adapte a
            <span className="font-serif italic text-[#d1b477]">
              {" "}
              tu historia
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/60">
            Explora casas, departamentos, terrenos y locales comerciales
            disponibles en Ciudad Victoria.
          </p>
        </div>
      </section>

      <section className="relative z-10 px-6 pb-24 md:px-16">
        <div className="mx-auto max-w-[1500px]">
          <div className="-mt-16 grid gap-4 rounded-3xl bg-white p-5 shadow-2xl md:grid-cols-[1.4fr_1fr_1fr] md:p-7">
            <label className="relative block">
              <span className="mb-2 block text-xs uppercase tracking-[0.15em] text-[#7a7f88]">
                Buscar
              </span>

              <Search
                size={18}
                className="absolute bottom-3.5 left-0 text-[#ad8c51]"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Título, colonia o ciudad"
                className="w-full border-b border-[#d8d3ca] py-3 pl-7 outline-none transition focus:border-[#ad8c51]"
              />
            </label>

            <label>
              <span className="mb-2 block text-xs uppercase tracking-[0.15em] text-[#7a7f88]">
                Operación
              </span>

              <select
                value={operation}
                onChange={(event) => setOperation(event.target.value)}
                className="w-full border-b border-[#d8d3ca] bg-transparent py-3 outline-none transition focus:border-[#ad8c51]"
              >
                <option value="all">Venta y renta</option>
                <option value="sale">Venta</option>
                <option value="rent">Renta</option>
              </select>
            </label>

            <label>
              <span className="mb-2 block text-xs uppercase tracking-[0.15em] text-[#7a7f88]">
                Tipo de propiedad
              </span>

              <select
                value={propertyType}
                onChange={(event) =>
                  setPropertyType(event.target.value)
                }
                className="w-full border-b border-[#d8d3ca] bg-transparent py-3 outline-none transition focus:border-[#ad8c51]"
              >
                <option value="all">Todos los tipos</option>
                <option value="house">Casas</option>
                <option value="apartment">Departamentos</option>
                <option value="land">Terrenos</option>
                <option value="commercial">Locales comerciales</option>
              </select>
            </label>
          </div>

          <div className="mb-10 mt-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <SlidersHorizontal
                size={19}
                className="text-[#ad8c51]"
              />

              <p>
                <strong>{filteredProperties.length}</strong>{" "}
                {filteredProperties.length === 1
                  ? "propiedad encontrada"
                  : "propiedades encontradas"}
              </p>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="flex w-fit items-center gap-2 text-sm text-[#6d737d] transition hover:text-[#ad8c51]"
              >
                <X size={16} />
                Limpiar filtros
              </button>
            )}
          </div>

          {filteredProperties.length === 0 ? (
            <div className="rounded-3xl border border-[#ded9cf] bg-white px-6 py-20 text-center">
              <Building2
                size={40}
                className="mx-auto text-[#ad8c51]"
              />

              <h2 className="mt-6 text-3xl font-medium">
                No encontramos propiedades
              </h2>

              <p className="mx-auto mt-3 max-w-md text-[#6d737d]">
                Intenta cambiar la búsqueda o elimina alguno de los filtros.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-7 rounded-full bg-[#16233b] px-7 py-3.5 font-medium text-white transition hover:bg-[#ad8c51]"
              >
                Mostrar todas
              </button>
            </div>
          ) : (
            <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
              {filteredProperties.map((property) => {
                const area =
                  property.construction_m2 ??
                  property.land_m2 ??
                  0;

                const location = property.neighborhood
                  ? `${property.neighborhood}, ${property.city}`
                  : property.city;

                const status =
                  statusConfiguration[property.status] ??
                  statusConfiguration.available;

                const isUnavailable =
                  property.status === "sold" ||
                  property.status === "rented";

                return (
                  <article key={property.id} className="group">
                    <div className="relative h-[350px] overflow-hidden rounded-[1.5rem] bg-[#ded9cf]">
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

                      <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                        <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold">
                          {operationLabels[property.operation_type]}
                        </span>

                        <span className="rounded-full bg-[#16233b]/85 px-4 py-2 text-xs text-white backdrop-blur-md">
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
                        aria-label={`Ver información sobre ${property.title}`}
                        className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#16233b] shadow-lg transition hover:bg-[#d1b477]"
                      >
                        <ArrowUpRight size={20} />
                      </a>
                    </div>

                    <div className="px-1 pt-6">
                      <p className="flex items-center gap-2 text-sm text-[#777c84]">
                        <MapPin
                          size={15}
                          className="shrink-0 text-[#ad8c51]"
                        />
                        {location}
                      </p>

                      <div className="mt-3 flex items-start justify-between gap-4">
                        <h2 className="max-w-[65%] text-2xl font-medium leading-tight">
                          {property.title}
                        </h2>

                        <p className="text-right font-semibold text-[#ad8c51]">
                          {formatPrice(property)}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-5 border-t border-[#dcd7cd] pt-5 text-sm text-[#696f78]">
                        {property.bedrooms > 0 && (
                          <span className="flex items-center gap-2">
                            <BedDouble size={17} />
                            {property.bedrooms} recámaras
                          </span>
                        )}

                        {property.bathrooms > 0 && (
                          <span className="flex items-center gap-2">
                            <Bath size={17} />
                            {property.bathrooms} baños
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
        </div>
      </section>
    </main>
  );
}