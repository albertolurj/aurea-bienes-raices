"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Building2,
  Home,
  Map,
  Store,
} from "lucide-react";

const propertyTypes = [
  {
    name: "Casas",
    description: "Espacios para comenzar una nueva historia",
    properties: "18 propiedades",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
    icon: Home,
    size: "md:col-span-7",
  },
  {
    name: "Departamentos",
    description: "Comodidad, ubicación y estilo contemporáneo",
    properties: "12 propiedades",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
    icon: Building2,
    size: "md:col-span-5",
  },
  {
    name: "Terrenos",
    description: "El punto de partida para construir tu futuro",
    properties: "9 propiedades",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85",
    icon: Map,
    size: "md:col-span-5",
  },
  {
    name: "Locales comerciales",
    description: "Ubicaciones estratégicas para hacer crecer tu negocio",
    properties: "7 propiedades",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
    icon: Store,
    size: "md:col-span-7",
  },
];

export default function PropertyTypes() {
  return (
    <section className="bg-[#101c31] px-6 py-24 text-white md:px-16 md:py-32">
      <div className="mx-auto max-w-[1500px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#d1b477]" />

              <p className="text-xs uppercase tracking-[0.3em] text-[#d1b477]">
                Encuentra lo que estás buscando
              </p>
            </div>

            <h2 className="max-w-3xl text-4xl font-medium leading-tight tracking-[-0.03em] md:text-6xl">
              Explora según tu
              <span className="font-serif italic text-[#d1b477]">
                {" "}
                estilo de vida
              </span>
            </h2>
          </div>

          <p className="max-w-md leading-7 text-white/60">
            Desde una residencia familiar hasta el lugar ideal para impulsar
            tu negocio, descubre oportunidades seleccionadas para ti.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {propertyTypes.map((propertyType, index) => {
            const Icon = propertyType.icon;

            return (
              <motion.article
                key={propertyType.name}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                }}
                className={`group relative min-h-[390px] overflow-hidden rounded-[1.75rem] ${propertyType.size}`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{
                    backgroundImage: `url(${propertyType.image})`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#07101f]/95 via-[#07101f]/30 to-transparent" />

                <div className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/20 backdrop-blur-md">
                  <Icon size={21} />
                </div>

                <div className="absolute right-6 top-6 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-white text-[#101c31] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight size={19} />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9">
                  <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#d1b477]">
                    {propertyType.properties}
                  </p>

                  <h3 className="text-3xl font-medium md:text-4xl">
                    {propertyType.name}
                  </h3>

                  <p className="mt-3 max-w-md leading-7 text-white/65">
                    {propertyType.description}
                  </p>

                  <div className="mt-6 h-px w-full bg-white/20">
                    <div className="h-px w-0 bg-[#d1b477] transition-all duration-500 group-hover:w-full" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}