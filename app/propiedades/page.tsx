import PropertyCatalog, {
  type CatalogProperty,
} from "@/components/PropertyCatalog";
import { createClient } from "@/lib/supabase/server";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Propiedades",
  description:
    "Consulta casas, departamentos, terrenos y locales comerciales en venta y renta en Ciudad Victoria.",
};

export default async function PropertiesPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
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
      neighborhood,
      bedrooms,
      bathrooms,
      construction_m2,
      land_m2,
      cover_image_url,
      status
    `)
    .eq("is_published", true)
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    console.error("Error loading catalog:", error);
  }

  return (
    <PropertyCatalog
      initialProperties={(data ?? []) as CatalogProperty[]}
    />
  );
}