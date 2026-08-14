"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Handshake,
  MapPinned,
  ShieldCheck,
} from "lucide-react";

const benefits = [
  {
    icon: MapPinned,
    title: "Conocimiento local",
    description:
      "Conocemos las zonas, oportunidades y crecimiento inmobiliario de Ciudad Victoria.",
  },
  {
    icon: Handshake,
    title: "Atención personalizada",
    description:
      "Escuchamos tus necesidades para presentarte propiedades que realmente se adapten a ti.",
  },
  {
    icon: ShieldCheck,
    title: "Proceso transparente",
    description:
      "Te acompañamos con información clara durante cada etapa de la operación.",
  },
];

export default function About() {
  return (
    <section
      id="nosotros"
      className="overflow-hidden bg-[#f7f5f0] px-6 py-24 text-[#16233b] md:px-16 md:py-32"
    >
      <div className="mx-auto grid max-w-[1500px] items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div
            className="min-h-[580px] rounded-[2rem] bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="absolute -bottom-8 -right-2 max-w-[270px] rounded-3xl bg-[#c8a864] p-7 text-[#101c31] shadow-xl md:-right-8"
          >
            <span className="font-serif text-6xl italic">A</span>

            <p className="mt-3 text-lg font-medium leading-7">
              Propiedades elegidas con criterio, experiencia y atención al
              detalle.
            </p>
          </motion.div>

          <div className="absolute -left-5 top-10 hidden h-28 w-28 rounded-full border border-[#ad8c51]/40 md:block" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#ad8c51]" />

            <p className="text-xs uppercase tracking-[0.3em] text-[#ad8c51]">
              Conoce Áurea
            </p>
          </div>

          <h2 className="max-w-2xl text-4xl font-medium leading-tight tracking-[-0.03em] md:text-6xl">
            Mucho más que encontrar una
            <span className="font-serif italic text-[#ad8c51]">
              {" "}
              propiedad
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-lg leading-8 text-[#646b75]">
            En Áurea Bienes Raíces entendemos que elegir un inmueble es una
            decisión importante. Por eso reunimos conocimiento local, atención
            cercana y propiedades cuidadosamente seleccionadas.
          </p>

          <p className="mt-5 max-w-xl leading-8 text-[#737983]">
            Nuestro propósito es ayudarte a encontrar un espacio que responda a
            tus necesidades actuales y también acompañe tus planes para el
            futuro.
          </p>

          <div className="mt-10 space-y-7">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="group flex gap-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#ad8c51]/30 text-[#ad8c51] transition group-hover:bg-[#ad8c51] group-hover:text-white">
                    <Icon size={20} />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold">{benefit.title}</h3>

                    <p className="mt-1 max-w-md leading-7 text-[#737983]">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <a
            href="#contacto"
            className="group mt-11 inline-flex items-center gap-3 rounded-full bg-[#16233b] px-7 py-4 font-medium text-white transition hover:bg-[#ad8c51]"
          >
            Hablar con un asesor

            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}