import Hero from "@/components/Hero";
import PropertyTypes from "@/components/PropertyTypes";
import About from "@/components/About";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  MapPin,
  Ruler,
} from "lucide-react";

const properties = [
  {
    id: 1,
    title: "Residencia en Campestre",
    location: "Campestre, Ciudad Victoria",
    type: "Casa",
    operation: "Venta",
    price: "$4,850,000",
    bedrooms: 3,
    bathrooms: 3,
    area: 285,
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Departamento Torre Victoria",
    location: "Zona Centro, Ciudad Victoria",
    type: "Departamento",
    operation: "Renta",
    price: "$18,500 / mes",
    bedrooms: 2,
    bathrooms: 2,
    area: 110,
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Casa contemporánea en Los Olivos",
    location: "Los Olivos, Ciudad Victoria",
    type: "Casa",
    operation: "Venta",
    price: "$3,750,000",
    bedrooms: 3,
    bathrooms: 2.5,
    area: 220,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Terreno residencial",
    location: "Carretera Interejidal, Ciudad Victoria",
    type: "Terreno",
    operation: "Venta",
    price: "$1,280,000",
    bedrooms: 0,
    bathrooms: 0,
    area: 640,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Local comercial en avenida principal",
    location: "Av. Tamaulipas, Ciudad Victoria",
    type: "Local comercial",
    operation: "Renta",
    price: "$24,000 / mes",
    bedrooms: 0,
    bathrooms: 1,
    area: 145,
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    title: "Residencia con jardín",
    location: "Hacienda del Santuario, Ciudad Victoria",
    type: "Casa",
    operation: "Venta",
    price: "$5,600,000",
    bedrooms: 4,
    bathrooms: 3.5,
    area: 340,
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#16233b]">
      <Hero />
      <ScrollToTop />

      <section id="propiedades" className="px-6 pb-24 pt-40 md:px-16">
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
              href="#propiedades"
              className="group flex w-fit items-center gap-3 border-b border-[#16233b] pb-2 text-sm font-medium"
            >
              Explorar todo el catálogo

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
            {properties.map((property) => (
              <article key={property.id} className="group">
                <div className="relative h-[360px] overflow-hidden rounded-[1.5rem] bg-[#ded9cf]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `url(${property.image})`,
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                  <div className="absolute left-5 top-5 flex gap-2">
                    <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#16233b] shadow-sm">
                      {property.operation}
                    </span>

                    <span className="rounded-full border border-white/40 bg-[#16233b]/80 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                      {property.type}
                    </span>
                  </div>

                  <button
                    type="button"
                    aria-label={`Ver ${property.title}`}
                    className="absolute bottom-5 right-5 flex h-12 w-12 translate-y-2 items-center justify-center rounded-full bg-white text-[#16233b] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <ArrowUpRight size={20} />
                  </button>
                </div>

                <div className="px-1 pt-6">
                  <div className="flex items-center gap-2 text-sm text-[#777c84]">
                    <MapPin size={15} className="text-[#ad8c51]" />
                    <span>{property.location}</span>
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-5">
                    <h3 className="max-w-[70%] text-2xl font-medium leading-tight transition-colors group-hover:text-[#ad8c51]">
                      {property.title}
                    </h3>

                    <p className="whitespace-nowrap text-lg font-semibold text-[#ad8c51]">
                      {property.price}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#dcd7cd] pt-5 text-sm text-[#696f78]">
                    {property.bedrooms > 0 && (
                      <span className="flex items-center gap-2">
                        <BedDouble size={17} />
                        {property.bedrooms}
                        <span className="hidden sm:inline">recámaras</span>
                      </span>
                    )}

                    {property.bathrooms > 0 && (
                      <span className="flex items-center gap-2">
                        <Bath size={17} />
                        {property.bathrooms}
                        <span className="hidden sm:inline">baños</span>
                      </span>
                    )}

                    <span className="flex items-center gap-2">
                      <Ruler size={17} />
                      {property.area} m²
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <a
              href="#propiedades"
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

      <PropertyTypes />
      <About />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}