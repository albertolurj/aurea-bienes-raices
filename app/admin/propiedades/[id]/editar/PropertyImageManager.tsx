"use client";

import { ChangeEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  Images,
  LoaderCircle,
  Star,
  Trash2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export type PropertyImage = {
  id: string;
  property_id: string;
  image_url: string;
  alt_text: string | null;
  display_order: number;
};

type PropertyImageManagerProps = {
  propertyId: string;
  propertyTitle: string;
  initialImages: PropertyImage[];
  initialCoverUrl: string | null;
};

const MAX_IMAGES = 10;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

function getStoragePath(imageUrl: string) {
  const marker = "/storage/v1/object/public/property-images/";
  const path = imageUrl.split(marker)[1];

  return path ? decodeURIComponent(path) : null;
}

export default function PropertyImageManager({
  propertyId,
  propertyTitle,
  initialImages,
  initialCoverUrl,
}: PropertyImageManagerProps) {
  const router = useRouter();
  const supabase = createClient();

  const [images, setImages] = useState(
    [...initialImages].sort(
      (first, second) => first.display_order - second.display_order,
    ),
  );

  const [coverUrl, setCoverUrl] = useState(initialCoverUrl);
  const [isUploading, setIsUploading] = useState(false);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.target.files ?? []);
    event.target.value = "";

    setErrorMessage("");
    setSuccessMessage("");

    const availableSpaces = MAX_IMAGES - images.length;

    if (availableSpaces <= 0) {
      setErrorMessage(`Solo puedes registrar ${MAX_IMAGES} imágenes.`);
      return;
    }

    const validFiles = selectedFiles
      .filter((file) => file.type.startsWith("image/"))
      .filter((file) => file.size <= MAX_FILE_SIZE)
      .slice(0, availableSpaces);

    if (validFiles.length === 0) {
      setErrorMessage(
        "Selecciona imágenes JPG, PNG o WebP de máximo 5 MB.",
      );
      return;
    }

    setIsUploading(true);

    const newImages: PropertyImage[] = [];
    const uploadedPaths: string[] = [];

    try {
      for (let index = 0; index < validFiles.length; index += 1) {
        const file = validFiles[index];

        const extension =
          file.name.split(".").pop()?.toLowerCase() || "jpg";

        const fileName = `${crypto.randomUUID()}.${extension}`;
        const storagePath = `${propertyId}/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("property-images")
          .upload(storagePath, file, {
            contentType: file.type,
            cacheControl: "3600",
            upsert: false,
          });

        if (uploadError) {
          throw uploadError;
        }

        uploadedPaths.push(storagePath);

        const { data: publicUrlData } = supabase.storage
          .from("property-images")
          .getPublicUrl(storagePath);

        const displayOrder = images.length + newImages.length;

        const { data: imageRecord, error: imageError } = await supabase
          .from("property_images")
          .insert({
            property_id: propertyId,
            image_url: publicUrlData.publicUrl,
            alt_text: `${propertyTitle} - imagen ${displayOrder + 1}`,
            display_order: displayOrder,
          })
          .select(`
            id,
            property_id,
            image_url,
            alt_text,
            display_order
          `)
          .single();

        if (imageError || !imageRecord) {
          throw imageError ?? new Error("No se registró la imagen.");
        }

        newImages.push(imageRecord as PropertyImage);
      }

      const updatedImages = [...images, ...newImages];
      setImages(updatedImages);

      if (!coverUrl && newImages[0]) {
        const { error: coverError } = await supabase
          .from("properties")
          .update({
            cover_image_url: newImages[0].image_url,
            updated_at: new Date().toISOString(),
          })
          .eq("id", propertyId);

        if (coverError) {
          throw coverError;
        }

        setCoverUrl(newImages[0].image_url);
      }

      setSuccessMessage(
        newImages.length === 1
          ? "La imagen se agregó correctamente."
          : "Las imágenes se agregaron correctamente.",
      );

      router.refresh();
    } catch (error) {
      console.error(error);

      if (uploadedPaths.length > 0) {
        await supabase.storage
          .from("property-images")
          .remove(uploadedPaths);
      }

      if (newImages.length > 0) {
        await supabase
          .from("property_images")
          .delete()
          .in(
            "id",
            newImages.map((image) => image.id),
          );
      }

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "No fue posible subir las imágenes.",
      );
    } finally {
      setIsUploading(false);
    }
  }

  async function makeCover(image: PropertyImage) {
    if (image.image_url === coverUrl) {
      return;
    }

    setProcessingId(image.id);
    setErrorMessage("");
    setSuccessMessage("");

    const { error } = await supabase
      .from("properties")
      .update({
        cover_image_url: image.image_url,
        updated_at: new Date().toISOString(),
      })
      .eq("id", propertyId);

    if (error) {
      setErrorMessage(error.message);
    } else {
      setCoverUrl(image.image_url);
      setSuccessMessage("La imagen de portada se actualizó.");
      router.refresh();
    }

    setProcessingId(null);
  }

  async function deleteImage(image: PropertyImage) {
    if (images.length === 1) {
      setErrorMessage(
        "La propiedad debe conservar al menos una imagen.",
      );
      return;
    }

    const confirmed = window.confirm(
      "¿Seguro que deseas eliminar esta imagen?",
    );

    if (!confirmed) {
      return;
    }

    setProcessingId(image.id);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const remainingImages = images.filter(
        (currentImage) => currentImage.id !== image.id,
      );

      const storagePath = getStoragePath(image.image_url);

      if (storagePath) {
        const { error: storageError } = await supabase.storage
          .from("property-images")
          .remove([storagePath]);

        if (storageError) {
          throw storageError;
        }
      }

      const { error: databaseError } = await supabase
        .from("property_images")
        .delete()
        .eq("id", image.id);

      if (databaseError) {
        throw databaseError;
      }

      if (image.image_url === coverUrl) {
        const newCover = remainingImages[0];

        const { error: coverError } = await supabase
          .from("properties")
          .update({
            cover_image_url: newCover.image_url,
            updated_at: new Date().toISOString(),
          })
          .eq("id", propertyId);

        if (coverError) {
          throw coverError;
        }

        setCoverUrl(newCover.image_url);
      }

      setImages(remainingImages);
      setSuccessMessage("La imagen se eliminó correctamente.");
      router.refresh();
    } catch (error) {
      console.error(error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "No fue posible eliminar la imagen.",
      );
    } finally {
      setProcessingId(null);
    }
  }

  async function moveImage(index: number, direction: "left" | "right") {
    const targetIndex = direction === "left" ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= images.length) {
      return;
    }

    setErrorMessage("");
    setSuccessMessage("");

    const reorderedImages = [...images];

    [reorderedImages[index], reorderedImages[targetIndex]] = [
      reorderedImages[targetIndex],
      reorderedImages[index],
    ];

    const normalizedImages = reorderedImages.map((image, imageIndex) => ({
      ...image,
      display_order: imageIndex,
    }));

    setImages(normalizedImages);

    const results = await Promise.all(
      normalizedImages.map((image) =>
        supabase
          .from("property_images")
          .update({
            display_order: image.display_order,
          })
          .eq("id", image.id),
      ),
    );

    const failedResult = results.find((result) => result.error);

    if (failedResult?.error) {
      setImages(images);
      setErrorMessage(failedResult.error.message);
      return;
    }

    setSuccessMessage("El orden de las imágenes se actualizó.");
    router.refresh();
  }

  return (
    <section className="mt-10 rounded-[2rem] border border-black/10 bg-white p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Images className="h-5 w-5 text-[#b9914e]" />

          <div>
            <h2 className="text-xl font-medium">Imágenes de la propiedad</h2>
            <p className="mt-1 text-xs text-slate-400">
              {images.length} de {MAX_IMAGES} imágenes registradas
            </p>
          </div>
        </div>

        <label
          className={`flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm text-white transition ${
            isUploading || images.length >= MAX_IMAGES
              ? "cursor-not-allowed bg-slate-400"
              : "cursor-pointer bg-[#0d1c32] hover:bg-[#b9914e]"
          }`}
        >
          {isUploading ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Subiendo…
            </>
          ) : (
            <>
              <ImagePlus className="h-4 w-4" />
              Agregar imágenes
            </>
          )}

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            disabled={isUploading || images.length >= MAX_IMAGES}
            onChange={handleUpload}
            className="hidden"
          />
        </label>
      </div>

      {errorMessage && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      {successMessage && (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-700">
          {successMessage}
        </div>
      )}

      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => {
          const isCover = image.image_url === coverUrl;
          const isProcessing = processingId === image.id;

          return (
            <article
              key={image.id}
              className={`overflow-hidden rounded-3xl border bg-white ${
                isCover
                  ? "border-[#b9914e] ring-4 ring-[#b9914e]/10"
                  : "border-black/10"
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.image_url}
                  alt={image.alt_text ?? propertyTitle}
                  className="h-full w-full object-cover"
                />

                {isCover && (
                  <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-[#d8b66e] px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-[#0d1c32]">
                    <Star className="h-3 w-3 fill-current" />
                    Portada
                  </span>
                )}

                {isProcessing && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <LoaderCircle className="h-6 w-6 animate-spin text-white" />
                  </div>
                )}
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium">
                    Imagen {index + 1}
                  </p>

                  <div className="flex gap-1">
                    <button
                      type="button"
                      disabled={index === 0 || isProcessing}
                      onClick={() => moveImage(index, "left")}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 transition hover:border-[#b9914e] disabled:opacity-30"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      disabled={
                        index === images.length - 1 || isProcessing
                      }
                      onClick={() => moveImage(index, "right")}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 transition hover:border-[#b9914e] disabled:opacity-30"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={isCover || isProcessing}
                    onClick={() => makeCover(image)}
                    className="flex items-center justify-center gap-1.5 rounded-full border border-[#b9914e] px-3 py-2 text-xs text-[#b9914e] transition hover:bg-[#b9914e] hover:text-white disabled:cursor-default disabled:opacity-40"
                  >
                    <Star className="h-3.5 w-3.5" />
                    Portada
                  </button>

                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => deleteImage(image)}
                    className="flex items-center justify-center gap-1.5 rounded-full border border-red-200 px-3 py-2 text-xs text-red-600 transition hover:bg-red-600 hover:text-white disabled:opacity-40"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Eliminar
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}