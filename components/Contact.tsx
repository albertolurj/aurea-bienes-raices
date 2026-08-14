"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-[#101c31] px-6 py-24 text-white md:px-16 md:py-32"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2000&q=85)",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#101c31] via-[#101c31]/95 to-[#101c31]/75" />

      <div className="relative z-10 mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#d1b477]" />

            <p className="text-xs uppercase tracking-[0.3em] text-[#d1b477]">
              Hablemos de tu próxima propiedad
            </p>
          </div>

          <h2 className="max-w-2xl text-4xl font-medium leading-tight tracking-[-0.03em] md:text-6xl">
            Tu próximo espacio puede comenzar con una
            <span className="font-serif italic text-[#d1b477]">
              {" "}
              conversación
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-lg leading-8 text-white/65">
            Cuéntanos qué estás buscando. Nuestro equipo te ayudará a explorar
            propiedades que se ajusten a tus necesidades y objetivos.
          </p>

          <div className="mt-10 space-y-5">
            <a
              href="tel:+528340000000"
              className="group flex items-center gap-5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-[#d1b477] transition group-hover:bg-[#d1b477] group-hover:text-[#101c31]">
                <Phone size={19} />
              </span>

              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/40">
                  Teléfono
                </span>
                <span className="mt-1 block font-medium">
                  (834) 000 0000
                </span>
              </span>
            </a>

            <a
              href="mailto:hola@aureabienesraices.mx"
              className="group flex items-center gap-5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-[#d1b477] transition group-hover:bg-[#d1b477] group-hover:text-[#101c31]">
                <Mail size={19} />
              </span>

              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/40">
                  Correo electrónico
                </span>
                <span className="mt-1 block font-medium">
                  hola@aureabienesraices.mx
                </span>
              </span>
            </a>

            <div className="flex items-center gap-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-[#d1b477]">
                <MapPin size={19} />
              </span>

              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/40">
                  Ubicación
                </span>
                <span className="mt-1 block font-medium">
                  Ciudad Victoria, Tamaulipas
                </span>
              </span>
            </div>
          </div>

          <a
            href="https://wa.me/?text=Hola%2C%20me%20interesa%20recibir%20informaci%C3%B3n%20sobre%20una%20propiedad."
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 flex w-fit items-center gap-3 rounded-full bg-[#25d366] px-7 py-4 font-medium text-[#10251a] transition hover:bg-[#55e683]"
          >
            <MessageCircle size={19} />
            Contactar por WhatsApp

            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="rounded-[2rem] bg-white p-7 text-[#16233b] shadow-2xl md:p-10"
        >
          <div className="mb-9">
            <p className="text-sm uppercase tracking-[0.25em] text-[#ad8c51]">
              Solicita información
            </p>

            <h3 className="mt-3 text-3xl font-medium">
              ¿Qué propiedad estás buscando?
            </h3>

            <p className="mt-3 text-sm leading-6 text-[#737983]">
              Completa tus datos y nos pondremos en contacto contigo.
            </p>
          </div>

          <form className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium">
                  Nombre completo
                </span>

                <input
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full border-b border-[#d8d3ca] bg-transparent px-0 py-3 outline-none transition placeholder:text-[#a2a5aa] focus:border-[#ad8c51]"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium">
                  Teléfono
                </span>

                <input
                  type="tel"
                  placeholder="(834) 000 0000"
                  className="w-full border-b border-[#d8d3ca] bg-transparent px-0 py-3 outline-none transition placeholder:text-[#a2a5aa] focus:border-[#ad8c51]"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-medium">
                Correo electrónico
              </span>

              <input
                type="email"
                placeholder="correo@ejemplo.com"
                className="w-full border-b border-[#d8d3ca] bg-transparent px-0 py-3 outline-none transition placeholder:text-[#a2a5aa] focus:border-[#ad8c51]"
              />
            </label>

            <div className="grid gap-6 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium">
                  Operación
                </span>

                <select
                  defaultValue=""
                  className="w-full border-b border-[#d8d3ca] bg-transparent px-0 py-3 outline-none transition focus:border-[#ad8c51]"
                >
                  <option value="" disabled>
                    Selecciona una opción
                  </option>
                  <option value="venta">Comprar</option>
                  <option value="renta">Rentar</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium">
                  Tipo de propiedad
                </span>

                <select
                  defaultValue=""
                  className="w-full border-b border-[#d8d3ca] bg-transparent px-0 py-3 outline-none transition focus:border-[#ad8c51]"
                >
                  <option value="" disabled>
                    Selecciona un tipo
                  </option>
                  <option value="casa">Casa</option>
                  <option value="departamento">Departamento</option>
                  <option value="terreno">Terreno</option>
                  <option value="local">Local comercial</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-medium">
                Mensaje
              </span>

              <textarea
                rows={4}
                placeholder="Cuéntanos qué características estás buscando..."
                className="w-full resize-none border-b border-[#d8d3ca] bg-transparent px-0 py-3 outline-none transition placeholder:text-[#a2a5aa] focus:border-[#ad8c51]"
              />
            </label>

            <button
              type="button"
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#16233b] px-7 py-4 font-medium text-white transition hover:bg-[#ad8c51]"
            >
              Enviar solicitud

              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>

            <p className="text-center text-xs leading-5 text-[#8a8e95]">
              Al enviar aceptas ser contactado para recibir información sobre
              propiedades.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}