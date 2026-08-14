"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  Building2,
  Home,
  KeyRound,
  MapPin,
  Menu,
  Search,
  X,
} from "lucide-react";

const navigation = [
  { label: "Inicio", href: "#" },
  { label: "Propiedades", href: "#propiedades" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
        setIsScrolled(window.scrollY > 60);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
        passive: true,
    });

    return () => {
        window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <section className="relative min-h-screen bg-[#101c31] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=90)",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#0c172a]/95 via-[#0c172a]/75 to-[#0c172a]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c172a]/80 via-transparent to-[#0c172a]/30" />

      <header
        className={`fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b px-5 transition-all duration-300 md:px-16 ${
            isScrolled
            ? "border-white/10 bg-[#091426]/90 py-4 shadow-xl backdrop-blur-xl"
            : "border-white/15 bg-transparent py-5 md:py-6"
        }`}
        >
        <a href="#" className="flex items-center gap-3" onClick={closeMenu}>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d1b477]/60 text-lg font-semibold text-[#d1b477]">
            A
          </span>

          <span>
            <span className="block text-base font-semibold tracking-[0.22em] md:text-lg">
              ÁUREA
            </span>

            <span className="block text-[8px] tracking-[0.3em] text-[#d1b477] md:text-[9px]">
              BIENES RAÍCES
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 text-sm text-white/80 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              className="transition hover:text-[#d1b477]"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contacto"
            className="hidden rounded-full border border-white/30 px-5 py-2.5 text-sm transition hover:border-[#d1b477] hover:bg-[#d1b477] hover:text-[#101c31] sm:inline-flex"
          >
            Agendar una visita
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((currentValue) => !currentValue)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/10 backdrop-blur-md transition hover:border-[#d1b477] hover:text-[#d1b477] lg:hidden"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="fixed left-5 right-5 top-[84px] z-40 rounded-3xl border border-white/15 bg-[#101c31]/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col">
              {navigation.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-center justify-between border-b border-white/10 px-2 py-4 text-lg transition last:border-none hover:pl-4 hover:text-[#d1b477]"
                >
                  {item.label}

                  <span className="font-serif text-sm italic text-[#d1b477]">
                    0{index + 1}
                  </span>
                </a>
              ))}
            </nav>

            <a
              href="#contacto"
              onClick={closeMenu}
              className="mt-5 flex items-center justify-center rounded-full bg-[#d1b477] px-6 py-4 font-medium text-[#101c31]"
            >
              Agendar una visita
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-92px)] max-w-[1500px] items-center px-6 pb-52 pt-32 md:px-16 md:pb-40">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#d1b477] md:w-10" />

            <p className="text-[10px] uppercase tracking-[0.25em] text-[#d1b477] md:text-sm md:tracking-[0.35em]">
              Propiedades exclusivas en Ciudad Victoria
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="max-w-4xl text-4xl font-medium leading-[1.05] tracking-[-0.04em] sm:text-5xl md:text-7xl lg:text-8xl"
          >
            Un lugar extraordinario para tu
            <span className="font-serif italic text-[#d1b477]">
              {" "}
              próxima historia
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-7 max-w-xl text-base leading-7 text-white/70 md:mt-8 md:text-lg md:leading-8"
          >
            Te acompañamos a descubrir espacios cuidadosamente seleccionados
            para vivir, invertir y construir tu futuro.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <a
              href="#propiedades"
              className="group flex items-center justify-center gap-3 rounded-full bg-[#d1b477] px-7 py-4 font-medium text-[#101c31] transition hover:bg-[#e0c995]"
            >
              Explorar propiedades

              <Search
                size={17}
                className="transition group-hover:rotate-12"
              />
            </a>

            <a
              href="#nosotros"
              className="flex items-center justify-center rounded-full border border-white/30 px-7 py-4 font-medium backdrop-blur-sm transition hover:bg-white/10"
            >
              Conoce Áurea
            </a>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#propiedades"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-32 right-8 z-20 hidden flex-col items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/60 md:flex"
      >
        Explorar

        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <ArrowDown size={18} />
        </motion.span>
      </motion.a>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.65 }}
        className="absolute bottom-0 left-1/2 z-30 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 translate-y-1/2 rounded-2xl bg-white p-3 text-[#101c31] shadow-2xl md:w-[calc(100%-3rem)] md:p-5"
      >
        <div className="grid grid-cols-2 gap-2 md:grid-cols-[1fr_1fr_1fr_auto] md:gap-3">
          <button className="flex items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-[#f5f1e8] md:px-4">
            <KeyRound size={19} className="shrink-0 text-[#ad8c51]" />

            <span>
              <span className="block text-[10px] text-[#7a7f88] md:text-xs">
                Operación
              </span>

              <span className="text-sm font-medium md:text-base">
                Venta o renta
              </span>
            </span>
          </button>

          <button className="flex items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-[#f5f1e8] md:px-4">
            <Home size={19} className="shrink-0 text-[#ad8c51]" />

            <span>
              <span className="block text-[10px] text-[#7a7f88] md:text-xs">
                Propiedad
              </span>

              <span className="text-sm font-medium md:text-base">
                Todos los tipos
              </span>
            </span>
          </button>

          <button className="col-span-2 flex items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-[#f5f1e8] md:col-span-1 md:px-4">
            <MapPin size={19} className="shrink-0 text-[#ad8c51]" />

            <span>
              <span className="block text-[10px] text-[#7a7f88] md:text-xs">
                Ubicación
              </span>

              <span className="text-sm font-medium md:text-base">
                Ciudad Victoria
              </span>
            </span>
          </button>

          <button className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-[#101c31] px-7 py-4 font-medium text-white transition hover:bg-[#ad8c51] md:col-span-1">
            <Search size={18} />
            Buscar
          </button>
        </div>
      </motion.div>

      <div className="absolute right-14 top-36 hidden items-center gap-2 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs backdrop-blur-md xl:flex">
        <Building2 size={15} className="text-[#d1b477]" />
        Selección exclusiva
      </div>
    </section>
  );
}