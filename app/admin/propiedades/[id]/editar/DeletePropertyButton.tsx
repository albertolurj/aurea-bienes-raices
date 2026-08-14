"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  LoaderCircle,
  Trash2,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type DeletePropertyButtonProps = {
  propertyId: string;
  propertyTitle: string;
};

export default function DeletePropertyButton({
  propertyId,
  propertyTitle,
}: DeletePropertyButtonProps) {
  const router = useRouter();
  const supabase = createClient();

  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const canDelete = confirmation.trim() === propertyTitle.trim();

  async function handleDelete() {
    if (!canDelete || isDeleting) {
      return;
    }

    setIsDeleting(true);
    setErrorMessage("");

    try {
      // Obtenemos primero los archivos que deberán eliminarse.
      const { data: storageFiles, error: listError } =
        await supabase.storage
          .from("property-images")
          .list(propertyId, {
            limit: 100,
          });

      if (listError) {
        throw new Error(
          `No fue posible consultar las imágenes: ${listError.message}`,
        );
      }

      // La función elimina property_images y properties.
      const { error: deleteError } = await supabase.rpc(
        "delete_property",
        {
          property_uuid: propertyId,
        },
      );

      if (deleteError) {
        throw new Error(deleteError.message);
      }

      // Después eliminamos los archivos físicos del Storage.
      if (storageFiles && storageFiles.length > 0) {
        const storagePaths = storageFiles.map(
          (file) => `${propertyId}/${file.name}`,
        );

        const { error: storageError } = await supabase.storage
          .from("property-images")
          .remove(storagePaths);

        if (storageError) {
          console.error(
            "La propiedad se eliminó, pero quedaron archivos en Storage:",
            storageError,
          );
        }
      }

      router.push("/admin/propiedades?deleted=1");
      router.refresh();
    } catch (error) {
      console.error(error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "No fue posible eliminar la propiedad.",
      );

      setIsDeleting(false);
    }
  }

  return (
    <>
      <section className="mt-7 rounded-[2rem] border border-red-200 bg-red-50 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="h-5 w-5" />
              <h2 className="text-lg font-medium">Zona de peligro</h2>
            </div>

            <p className="mt-2 max-w-xl text-sm leading-6 text-red-700/70">
              Elimina permanentemente la propiedad, sus imágenes y toda su
              información. Esta operación no se puede deshacer.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setConfirmation("");
              setErrorMessage("");
              setIsOpen(true);
            }}
            className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm text-white transition hover:bg-red-700"
          >
            <Trash2 className="h-4 w-4" />
            Eliminar propiedad
          </button>
        </div>
      </section>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071224]/75 px-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-property-title"
        >
          <div className="w-full max-w-lg rounded-[2rem] bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                <AlertTriangle className="h-6 w-6" />
              </span>

              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setIsOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 transition hover:border-slate-400 disabled:opacity-40"
                aria-label="Cerrar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h2
              id="delete-property-title"
              className="mt-6 text-2xl font-medium text-[#0d1c32]"
            >
              Eliminar propiedad
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Esta acción eliminará permanentemente:
            </p>

            <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-slate-500">
              <li>La información de la propiedad.</li>
              <li>Todos los registros de imágenes.</li>
              <li>Todos los archivos guardados en Storage.</li>
            </ul>

            <label className="mt-6 block text-sm font-medium text-[#0d1c32]">
              Escribe el título para confirmar:
              <span className="mt-2 block rounded-xl bg-slate-100 px-3 py-2 text-xs font-normal text-slate-600">
                {propertyTitle}
              </span>

              <input
                type="text"
                value={confirmation}
                disabled={isDeleting}
                onChange={(event) => setConfirmation(event.target.value)}
                autoComplete="off"
                className="mt-3 h-13 w-full rounded-2xl border border-slate-200 px-4 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100 disabled:bg-slate-100"
              />
            </label>

            {errorMessage && (
              <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {errorMessage}
              </div>
            )}

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-slate-200 px-5 py-3 text-sm transition hover:border-slate-400 disabled:opacity-40"
              >
                Cancelar
              </button>

              <button
                type="button"
                disabled={!canDelete || isDeleting}
                onClick={handleDelete}
                className="flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-3 text-sm text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isDeleting ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    Eliminando…
                  </>
                ) : (
                  <>
                    <Trash2 className="h-4 w-4" />
                    Eliminar definitivamente
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}