import {
  ArrowUp,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const navigation = [
  { label: "Inicio", href: "#" },
  { label: "Propiedades", href: "#propiedades" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

const propertyLinks = [
  "Casas en venta",
  "Casas en renta",
  "Departamentos",
  "Terrenos",
  "Locales comerciales",
];

const socialNetworks = [
  { label: "IG", name: "Instagram" },
  { label: "FB", name: "Facebook" },
  { label: "IN", name: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-[#091426] px-6 pb-8 pt-20 text-white md:px-16">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-14 border-b border-white/10 pb-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.8fr_1fr]">
          <div>
            <a href="#" className="flex w-fit items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d1b477]/60 text-xl font-semibold text-[#d1b477]">
                A
              </span>

              <span>
                <span className="block text-xl font-semibold tracking-[0.22em]">
                  ÁUREA
                </span>

                <span className="block text-[9px] tracking-[0.3em] text-[#d1b477]">
                  BIENES RAÍCES
                </span>
              </span>
            </a>

            <p className="mt-7 max-w-sm leading-7 text-white/55">
              Espacios cuidadosamente seleccionados para vivir, invertir y
              construir nuevas historias en Ciudad Victoria.
            </p>

            <div className="mt-7 flex gap-3">
              {socialNetworks.map((socialNetwork) => (
                <a
                  key={socialNetwork.name}
                  href="#"
                  aria-label={socialNetwork.name}
                  title={socialNetwork.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[10px] font-semibold tracking-wider text-white/60 transition hover:border-[#d1b477] hover:bg-[#d1b477] hover:text-[#091426]"
                >
                  {socialNetwork.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d1b477]">
              Navegación
            </h3>

            <ul className="mt-6 space-y-4">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-white/60 transition hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d1b477]">
              Propiedades
            </h3>

            <ul className="mt-6 space-y-4">
              {propertyLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#propiedades"
                    className="text-sm text-white/60 transition hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d1b477]">
              Contacto
            </h3>

            <div className="mt-6 space-y-5">
              <div className="flex gap-3 text-sm text-white/60">
                <MapPin
                  size={18}
                  className="shrink-0 text-[#d1b477]"
                />

                <span>Ciudad Victoria, Tamaulipas, México</span>
              </div>

              <a
                href="tel:+528340000000"
                className="flex gap-3 text-sm text-white/60 transition hover:text-white"
              >
                <Phone
                  size={18}
                  className="shrink-0 text-[#d1b477]"
                />

                <span>(834) 000 0000</span>
              </a>

              <a
                href="mailto:hola@aureabienesraices.mx"
                className="flex gap-3 text-sm text-white/60 transition hover:text-white"
              >
                <Mail
                  size={18}
                  className="shrink-0 text-[#d1b477]"
                />

                <span className="break-all">
                  hola@aureabienesraices.mx
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 pt-8 text-xs text-white/40 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} Áurea Bienes Raíces. Proyecto
            demostrativo.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#" className="transition hover:text-white">
              Aviso de privacidad
            </a>

            <a href="#" className="transition hover:text-white">
              Términos y condiciones
            </a>

            <a
              href="#"
              className="flex items-center gap-2 text-white/70 transition hover:text-[#d1b477]"
            >
              Volver arriba
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}