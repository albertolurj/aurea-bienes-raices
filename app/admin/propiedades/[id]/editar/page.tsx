import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Building2 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import EditPropertyForm, {
  type EditableProperty,
} from "./EditPropertyForm";
import PropertyImageManager, {
  type PropertyImage,
} from "./PropertyImageManager";
import DeletePropertyButton from "./DeletePropertyButton";

type EditPropertyPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditPropertyPage({
  params,
}: EditPropertyPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: claimsData } = await supabase.auth.getClaims();

  if (!claimsData?.claims) {
    redirect("/admin/login");
  }

  const { data: property, error: propertyError } = await supabase
    .from("properties")
    .select(`
      id,
      title,
      slug,
      description,
      operation_type,
      property_type,
      price,
      currency,
      city,
      state,
      neighborhood,
      address,
      bedrooms,
      bathrooms,
      parking_spaces,
      construction_m2,
      land_m2,
      amenities,
      cover_image_url,
      status,
      is_published,
      is_featured
    `)
    .eq("id", id)
    .single();

  if (propertyError || !property) {
    notFound();
  }

  const { data: images, error: imagesError } = await supabase
    .from("property_images")
    .select(`
      id,
      property_id,
      image_url,
      alt_text,
      display_order
    `)
    .eq("property_id", id)
    .order("display_order", {
      ascending: true,
    });

  return (
    <main className="min-h-screen bg-[#f5f2ec] text-[#0d1c32]">
      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/admin" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#b9914e]">
              <Building2 className="h-5 w-5 text-[#b9914e]" />
            </span>

            <div>
              <p className="font-semibold tracking-[0.2em]">ÁUREA</p>
              <p className="text-[9px] tracking-[0.28em] text-[#b9914e]">
                ADMINISTRACIÓN
              </p>
            </div>
          </Link>

          <Link
            href="/admin/propiedades"
            className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-sm transition hover:border-[#b9914e] hover:text-[#b9914e]"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
        <p className="text-xs uppercase tracking-[0.28em] text-[#b9914e]">
          Catálogo administrativo
        </p>

        <h1 className="mt-3 text-4xl font-medium sm:text-5xl">
          Editar propiedad
        </h1>

        <p className="mt-3 text-sm text-slate-500">
          Modifica la información y las imágenes de {property.title}.
        </p>

        {imagesError && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
            No fue posible cargar las imágenes: {imagesError.message}
          </div>
        )}

        {!imagesError && (
          <PropertyImageManager
            propertyId={property.id}
            propertyTitle={property.title}
            initialImages={(images ?? []) as PropertyImage[]}
            initialCoverUrl={property.cover_image_url}
          />
        )}

        <EditPropertyForm
          property={property as EditableProperty}
        />
        <DeletePropertyButton
          propertyId={property.id}
          propertyTitle={property.title}
        />
      </div>
    </main>
  );
}