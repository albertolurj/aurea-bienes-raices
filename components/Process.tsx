"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Search,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Explora",
    description:
      "Consulta propiedades seleccionadas y utiliza los filtros para encontrar las opciones que mejor se adapten a ti.",
  },
  {
    number: "02",
    icon: CalendarDays,
    title: "Agenda una visita",
    description:
      "Selecciona la propiedad que te interesa y comunícate con nosotros para conocerla personalmente.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Encuentra tu espacio",
    description:
      "Recibe acompañamiento e información clara para tomar una decisión con mayor seguridad.",
  },
];

export default function Process() {
  return (
    <section className="bg-white px-6 py-24 text-[#16233b] md:px-16 md:py-32">
      <div className="mx-auto max-w-[1500px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#ad8c51]" />

            <p className="text-xs uppercase tracking-[0.3em] text-[#ad8c51]">
              Un proceso sencillo
            </p>

            <span className="h-px w-10 bg-[#ad8c51]" />
          </div>

          <h2 className="text-4xl font-medium leading-tight tracking-[-0.03em] md:text-6xl">
            Tu próxima propiedad,
            <span className="font-serif italic text-[#ad8c51]">
              {" "}
              paso a paso
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#6d737d]">
            Hacemos que encontrar una propiedad sea una experiencia clara,
            cercana y bien acompañada.
          </p>
        </motion.div>

        <div className="relative grid gap-8 lg:grid-cols-3">
          <div className="absolute left-[16.66%] right-[16.66%] top-16 hidden h-px bg-[#dcd7cd] lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.15,
                }}
                className="group relative rounded-[2rem] border border-[#e5e0d7] bg-[#f8f6f1] p-8 transition duration-500 hover:-translate-y-2 hover:border-[#c8a864]/50 hover:shadow-xl md:p-10"
              >
                <div className="relative z-10 mb-10 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#16233b] text-white transition duration-300 group-hover:bg-[#ad8c51]">
                    <Icon size={22} />
                  </div>

                  <span className="font-serif text-5xl italic text-[#d8d1c5] transition group-hover:text-[#c8a864]">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold">{step.title}</h3>

                <p className="mt-4 min-h-[84px] leading-7 text-[#6d737d]">
                  {step.description}
                </p>

                <a
                  href={index === 0 ? "#propiedades" : "#contacto"}
                  className="mt-8 inline-flex items-center gap-3 text-sm font-semibold"
                >
                  {index === 0 ? "Ver propiedades" : "Continuar"}

                  <ArrowUpRight
                    size={17}
                    className="text-[#ad8c51] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>

                <div className="absolute bottom-0 left-10 right-10 h-[3px] origin-left scale-x-0 bg-[#ad8c51] transition-transform duration-500 group-hover:scale-x-100" />
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#16233b] px-8 py-7 text-white md:flex-row md:px-10"
        >
          <div>
            <p className="text-lg font-medium">
              ¿Ya encontraste una propiedad que te interesa?
            </p>

            <p className="mt-1 text-sm text-white/60">
              Agenda una visita y recibe atención personalizada.
            </p>
          </div>

          <a
            href="#contacto"
            className="group flex items-center gap-3 rounded-full bg-[#c8a864] px-7 py-3.5 font-medium text-[#16233b] transition hover:bg-[#dec68f]"
          >
            Agendar una visita

            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}