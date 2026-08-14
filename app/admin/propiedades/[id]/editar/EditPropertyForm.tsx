"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  CircleDollarSign,
  FileText,
  House,
  LoaderCircle,
  MapPin,
  Ruler,
  Save,
  Star,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export type EditableProperty = {
  id: string;
  title: string;
  slug: string;
  description: string;
  operation_type: string;
  property_type: string;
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
  status: string;
  is_published: boolean;
  is_featured: boolean;
};

type EditPropertyFormProps = {
  property: EditableProperty;
};

function createSlug(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function optionalNumber(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || value.trim() === "") {
    return null;
  }

  return Number(value);
}

export default function EditPropertyForm({
  property,
}: EditPropertyFormProps) {
  const router = useRouter();
  const supabase = createClient();

  const [title, setTitle] = useState(property.title);
  const [slug, setSlug] = useState(property.slug);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const inputClass =
    "mt-2 h-13 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-[#b9914e] focus:ring focus:ring-4 focus:ring-[#b9914e]/10";

  const labelClass = "block text-sm font-medium text-[#0d1c32]";

  async function validateSlug(candidate: string) {
    const { data, error } = await supabase
      .from("properties")
      .select("id")
      .eq("slug", candidate)
      .neq("id", property.id)
      .maybeSingle();

    if (error) {
      throw error;
    }

    if (data) {
      throw new Error(
        "Ese enlace ya está siendo utilizado por otra propiedad.",
      );
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    const formData = new FormData(event.currentTarget);

    try {
      const cleanSlug = createSlug(slug || title);

      if (!cleanSlug) {
        throw new Error("El enlace de la propiedad no es válido.");
      }

      await validateSlug(cleanSlug);

      const amenities = String(formData.get("amenities") ?? "")
        .split(",")
        .map((amenity) => amenity.trim())
        .filter(Boolean);

      const updates = {
        title: title.trim(),
        slug: cleanSlug,
        description: String(formData.get("description") ?? "").trim(),
        operation_type: String(formData.get("operation_type")),
        property_type: String(formData.get("property_type")),
        price: Number(formData.get("price")),
        currency: "MXN",
        city: String(formData.get("city") ?? "").trim(),
        state: String(formData.get("state") ?? "").trim(),
        neighborhood:
          String(formData.get("neighborhood") ?? "").trim() || null,
        address: String(formData.get("address") ?? "").trim() || null,
        bedrooms: Number(formData.get("bedrooms") ?? 0),
        bathrooms: Number(formData.get("bathrooms") ?? 0),
        parking_spaces: Number(formData.get("parking_spaces") ?? 0),
        construction_m2: optionalNumber(formData.get("construction_m2")),
        land_m2: optionalNumber(formData.get("land_m2")),
        amenities,
        status: String(formData.get("status")),
        is_published: formData.get("is_published") === "on",
        is_featured: formData.get("is_featured") === "on",
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase
        .from("properties")
        .update(updates)
        .eq("id", property.id);

      if (error) {
        throw error;
      }

      setSlug(cleanSlug);
      setSuccessMessage("Los cambios se guardaron correctamente.");
      router.refresh();
    } catch (error) {
      console.error(error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "No fue posible actualizar la propiedad.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 space-y-7">
      {errorMessage && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      {successMessage && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-700">
          {successMessage}
        </div>
      )}

      <section className="rounded-[2rem] border border-black/10 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 text-[#b9914e]" />
          <h2 className="text-xl font-medium">Información principal</h2>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <label className={labelClass}>
            Título
            <input
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Enlace
            <input
              required
              value={slug}
              onChange={(event) => setSlug(createSlug(event.target.value))}
              className={inputClass}
            />
            <span className="mt-2 block text-xs font-normal text-slate-400">
              /propiedades/{slug}
            </span>
          </label>

          <label className={`${labelClass} md:col-span-2`}>
            Descripción
            <textarea
              name="description"
              required
              rows={7}
              defaultValue={property.description}
              className="mt-2 w-full resize-y rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#b9914e] focus:ring-4 focus:ring-[#b9914e]/10"
            />
          </label>
        </div>
      </section>

      <section className="rounded-[2rem] border border-black/10 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <House className="h-5 w-5 text-[#b9914e]" />
          <h2 className="text-xl font-medium">Tipo y operación</h2>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <label className={labelClass}>
            Operación
            <select
              name="operation_type"
              defaultValue={property.operation_type}
              className={inputClass}
            >
              <option value="sale">Venta</option>
              <option value="rent">Renta</option>
            </select>
          </label>

          <label className={labelClass}>
            Tipo
            <select
              name="property_type"
              defaultValue={property.property_type}
              className={inputClass}
            >
              <option value="house">Casa</option>
              <option value="apartment">Departamento</option>
              <option value="land">Terreno</option>
              <option value="commercial">Local comercial</option>
            </select>
          </label>

          <label className={labelClass}>
            Estado
            <select
              name="status"
              defaultValue={property.status}
              className={inputClass}
            >
              <option value="available">Disponible</option>
              <option value="sold">Vendida</option>
              <option value="rented">Rentada</option>
            </select>
          </label>

          <label className={labelClass}>
            Precio
            <div className="relative">
              <CircleDollarSign className="absolute left-4 top-6 h-4 w-4 text-[#b9914e]" />
              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                required
                defaultValue={property.price}
                className={`${inputClass} pl-11`}
              />
            </div>
          </label>
        </div>
      </section>

      <section className="rounded-[2rem] border border-black/10 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <MapPin className="h-5 w-5 text-[#b9914e]" />
          <h2 className="text-xl font-medium">Ubicación</h2>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <label className={labelClass}>
            Ciudad
            <input
              name="city"
              required
              defaultValue={property.city}
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Estado
            <input
              name="state"
              required
              defaultValue={property.state}
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Colonia o zona
            <input
              name="neighborhood"
              defaultValue={property.neighborhood ?? ""}
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Dirección
            <input
              name="address"
              defaultValue={property.address ?? ""}
              className={inputClass}
            />
          </label>
        </div>
      </section>

      <section className="rounded-[2rem] border border-black/10 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <Ruler className="h-5 w-5 text-[#b9914e]" />
          <h2 className="text-xl font-medium">Características</h2>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <label className={labelClass}>
            Recámaras
            <input
              name="bedrooms"
              type="number"
              min="0"
              required
              defaultValue={property.bedrooms}
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Baños
            <input
              name="bathrooms"
              type="number"
              min="0"
              step="0.5"
              required
              defaultValue={property.bathrooms}
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Estacionamientos
            <input
              name="parking_spaces"
              type="number"
              min="0"
              required
              defaultValue={property.parking_spaces}
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Construcción m²
            <input
              name="construction_m2"
              type="number"
              min="0"
              step="0.01"
              defaultValue={property.construction_m2 ?? ""}
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Terreno m²
            <input
              name="land_m2"
              type="number"
              min="0"
              step="0.01"
              defaultValue={property.land_m2 ?? ""}
              className={inputClass}
            />
          </label>

          <label className={`${labelClass} sm:col-span-2 lg:col-span-5`}>
            Amenidades
            <input
              name="amenities"
              defaultValue={property.amenities.join(", ")}
              className={inputClass}
            />
            <span className="mt-2 block text-xs font-normal text-slate-400">
              Separa las amenidades utilizando comas.
            </span>
          </label>
        </div>
      </section>

      <section className="rounded-[2rem] bg-[#0d1c32] p-6 text-white sm:p-8">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="flex cursor-pointer gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <input
              name="is_published"
              type="checkbox"
              defaultChecked={property.is_published}
              className="mt-1 h-4 w-4 accent-[#d8b66e]"
            />

            <span>
              <span className="flex items-center gap-2 font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#d8b66e]" />
                Propiedad publicada
              </span>
              <span className="mt-1 block text-xs text-white/50">
                Será visible en el catálogo público.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <input
              name="is_featured"
              type="checkbox"
              defaultChecked={property.is_featured}
              className="mt-1 h-4 w-4 accent-[#d8b66e]"
            />

            <span>
              <span className="flex items-center gap-2 font-medium">
                <Star className="h-4 w-4 text-[#d8b66e]" />
                Propiedad destacada
              </span>
              <span className="mt-1 block text-xs text-white/50">
                Se mostrará entre las propiedades principales.
              </span>
            </span>
          </label>
        </div>
      </section>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => router.push("/admin/propiedades")}
          disabled={isSaving}
          className="rounded-full border border-slate-300 px-7 py-3.5 text-sm transition hover:border-[#b9914e]"
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={isSaving}
          className="flex items-center justify-center gap-2 rounded-full bg-[#0d1c32] px-8 py-3.5 text-sm text-white transition hover:bg-[#b9914e] disabled:opacity-70"
        >
          {isSaving ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Guardando…
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Guardar cambios
            </>
          )}
        </button>
      </div>
    </form>
  );
}