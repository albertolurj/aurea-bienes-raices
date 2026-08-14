"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import PropertyImageUploader from "./PropertyImageUploader";

import {
  Building,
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

export default function PropertyForm() {
  const router = useRouter();
  const supabase = createClient();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [errorMessage, setErrorMessage] = useState("");

  function handleTitleChange(value: string) {
    setTitle(value);

    if (!slugEdited) {
      setSlug(createSlug(value));
    }
  }

  async function getAvailableSlug(initialSlug: string) {
    let candidate = initialSlug;
    let suffix = 2;

    while (true) {
      const { data, error } = await supabase
        .from("properties")
        .select("id")
        .eq("slug", candidate)
        .maybeSingle();

      if (error) {
        throw error;
      }

      if (!data) {
        return candidate;
      }

      candidate = `${initialSlug}-${suffix}`;
      suffix += 1;
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  setIsSaving(true);
  setErrorMessage("");

  const formData = new FormData(event.currentTarget);

  let createdPropertyId: string | null = null;
  const uploadedPaths: string[] = [];

  try {
    if (imageFiles.length === 0) {
      throw new Error("Selecciona al menos una imagen para la propiedad.");
    }

    const cleanSlug = createSlug(slug || title);

    if (!cleanSlug) {
      throw new Error("No fue posible generar el enlace de la propiedad.");
    }

    const availableSlug = await getAvailableSlug(cleanSlug);

    const amenities = String(formData.get("amenities") ?? "")
      .split(",")
      .map((amenity) => amenity.trim())
      .filter(Boolean);

    const property = {
      title: title.trim(),
      slug: availableSlug,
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
    };

    const {
      data: createdProperty,
      error: propertyError,
    } = await supabase
      .from("properties")
      .insert(property)
      .select("id, slug")
      .single();

    if (propertyError || !createdProperty) {
      throw propertyError ?? new Error("No se creó la propiedad.");
    }

    createdPropertyId = createdProperty.id;

    const imageRecords = [];

    for (let index = 0; index < imageFiles.length; index += 1) {
      const file = imageFiles[index];

      const extension =
        file.name.split(".").pop()?.toLowerCase() || "jpg";

      const fileName = `${crypto.randomUUID()}.${extension}`;
      const storagePath = `${createdProperty.id}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("property-images")
        .upload(storagePath, file, {
          contentType: file.type,
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        throw new Error(
          `No se pudo subir la imagen ${index + 1}: ${uploadError.message}`,
        );
      }

      uploadedPaths.push(storagePath);

      const { data: publicUrlData } = supabase.storage
        .from("property-images")
        .getPublicUrl(storagePath);

      imageRecords.push({
        property_id: createdProperty.id,
        image_url: publicUrlData.publicUrl,
        alt_text: `${title.trim()} - imagen ${index + 1}`,
        display_order: index,
      });
    }

    const { error: imagesError } = await supabase
      .from("property_images")
      .insert(imageRecords);

    if (imagesError) {
      throw new Error(
        `No fue posible registrar las imágenes: ${imagesError.message}`,
      );
    }

    const { error: coverError } = await supabase
      .from("properties")
      .update({
        cover_image_url: imageRecords[0].image_url,
      })
      .eq("id", createdProperty.id);

    if (coverError) {
      throw new Error(
        `No fue posible guardar la portada: ${coverError.message}`,
      );
    }

    router.push("/admin/propiedades?created=1");
    router.refresh();
  } catch (error) {
    console.error(error);

    // Si algo falla, elimina los archivos y el registro incompleto.
    if (uploadedPaths.length > 0) {
      await supabase.storage
        .from("property-images")
        .remove(uploadedPaths);
    }

    if (createdPropertyId) {
      await supabase
        .from("property_images")
        .delete()
        .eq("property_id", createdPropertyId);

      await supabase
        .from("properties")
        .delete()
        .eq("id", createdPropertyId);
    }

    setErrorMessage(
      error instanceof Error
        ? error.message
        : "No fue posible guardar la propiedad.",
    );

    setIsSaving(false);
  }
}

  const inputClass =
    "mt-2 h-13 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-[#b9914e] focus:ring-4 focus:ring-[#b9914e]/10";

  const labelClass = "block text-sm font-medium text-[#0d1c32]";

  return (
    <form onSubmit={handleSubmit} className="mt-10 space-y-7">
      {errorMessage && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      <section className="rounded-[2rem] border border-black/10 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 text-[#b9914e]" />
          <h2 className="text-xl font-medium">Información principal</h2>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <label className={labelClass}>
            Título de la propiedad
            <input
              name="title"
              required
              value={title}
              onChange={(event) => handleTitleChange(event.target.value)}
              placeholder="Residencia contemporánea en Campestre"
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Enlace de la propiedad
            <input
              name="slug"
              required
              value={slug}
              onChange={(event) => {
                setSlugEdited(true);
                setSlug(createSlug(event.target.value));
              }}
              placeholder="residencia-contemporanea-campestre"
              className={inputClass}
            />
            <span className="mt-2 block text-xs font-normal text-slate-400">
              /propiedades/{slug || "nombre-de-la-propiedad"}
            </span>
          </label>

          <label className={`${labelClass} md:col-span-2`}>
            Descripción
            <textarea
              name="description"
              required
              rows={7}
              placeholder="Describe las características principales de la propiedad..."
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
              required
              defaultValue="sale"
              className={inputClass}
            >
              <option value="sale">Venta</option>
              <option value="rent">Renta</option>
            </select>
          </label>

          <label className={labelClass}>
            Tipo de propiedad
            <select
              name="property_type"
              required
              defaultValue="house"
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
              required
              defaultValue="available"
              className={inputClass}
            >
              <option value="available">Disponible</option>
              <option value="sold">Vendida</option>
              <option value="rented">Rentada</option>
            </select>
          </label>

          <label className={labelClass}>
            Precio en MXN
            <div className="relative">
              <CircleDollarSign className="absolute left-4 top-6 h-4 w-4 text-[#b9914e]" />
              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                required
                placeholder="4850000"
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
              defaultValue="Ciudad Victoria"
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Estado
            <input
              name="state"
              required
              defaultValue="Tamaulipas"
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Colonia o zona
            <input
              name="neighborhood"
              placeholder="Campestre"
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Dirección
            <input
              name="address"
              placeholder="Calle, número y referencias"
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
              defaultValue="0"
              required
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
              defaultValue="0"
              required
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Estacionamientos
            <input
              name="parking_spaces"
              type="number"
              min="0"
              defaultValue="0"
              required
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
              placeholder="220"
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
              placeholder="300"
              className={inputClass}
            />
          </label>

          <label className={`${labelClass} sm:col-span-2 lg:col-span-5`}>
            Amenidades
            <input
              name="amenities"
              placeholder="Alberca, jardín, cocina integral, aire acondicionado"
              className={inputClass}
            />
            <span className="mt-2 block text-xs font-normal text-slate-400">
              Separa cada amenidad utilizando una coma.
            </span>
          </label>
        </div>
      </section>
      <PropertyImageUploader
        files={imageFiles}
        onChange={setImageFiles}
      />

      <section className="rounded-[2rem] bg-[#0d1c32] p-6 text-white sm:p-8">
        <div className="flex items-center gap-3">
          <Building className="h-5 w-5 text-[#d8b66e]" />
          <h2 className="text-xl font-medium">Publicación</h2>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2">
          <label className="flex cursor-pointer items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-[#d8b66e]/50">
            <input
              name="is_published"
              type="checkbox"
              className="mt-1 h-4 w-4 accent-[#d8b66e]"
            />

            <span>
              <span className="flex items-center gap-2 font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#d8b66e]" />
                Publicar propiedad
              </span>
              <span className="mt-1 block text-xs leading-5 text-white/50">
                La propiedad aparecerá inmediatamente en el catálogo público.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-[#d8b66e]/50">
            <input
              name="is_featured"
              type="checkbox"
              className="mt-1 h-4 w-4 accent-[#d8b66e]"
            />

            <span>
              <span className="flex items-center gap-2 font-medium">
                <Star className="h-4 w-4 text-[#d8b66e]" />
                Marcar como destacada
              </span>
              <span className="mt-1 block text-xs leading-5 text-white/50">
                Podrá mostrarse dentro de las propiedades principales.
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
          className="rounded-full border border-slate-300 px-7 py-3.5 text-sm transition hover:border-[#b9914e] hover:text-[#b9914e] disabled:opacity-50"
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={isSaving}
          className="flex items-center justify-center gap-2 rounded-full bg-[#0d1c32] px-8 py-3.5 text-sm text-white transition hover:bg-[#b9914e] disabled:cursor-wait disabled:opacity-70"
        >
          {isSaving ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Guardando…
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Guardar propiedad
            </>
          )}
        </button>
      </div>
    </form>
  );
}