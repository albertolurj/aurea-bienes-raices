"use client";

import { ChangeEvent } from "react";
import { ImagePlus, Images, X } from "lucide-react";

type PropertyImageUploaderProps = {
  files: File[];
  onChange: (files: File[]) => void;
};

const MAX_IMAGES = 10;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function PropertyImageUploader({
  files,
  onChange,
}: PropertyImageUploaderProps) {
  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.target.files ?? []);
    const availableSpaces = MAX_IMAGES - files.length;

    const validFiles = selectedFiles
      .filter((file) => file.type.startsWith("image/"))
      .filter((file) => file.size <= MAX_FILE_SIZE)
      .slice(0, availableSpaces);

    onChange([...files, ...validFiles]);
    event.target.value = "";
  }

  function removeImage(index: number) {
    onChange(files.filter((_, fileIndex) => fileIndex !== index));
  }

  return (
    <section className="rounded-[2rem] border border-black/10 bg-white p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <Images className="h-5 w-5 text-[#b9914e]" />
        <div>
          <h2 className="text-xl font-medium">Imágenes</h2>
          <p className="mt-1 text-xs text-slate-400">
            La primera imagen será utilizada como portada.
          </p>
        </div>
      </div>

      <label className="mt-7 flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-[#faf8f4] px-6 py-12 text-center transition hover:border-[#b9914e] hover:bg-[#b9914e]/5">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0d1c32] text-white">
          <ImagePlus className="h-6 w-6" />
        </span>

        <span className="mt-4 font-medium">
          Selecciona las imágenes
        </span>

        <span className="mt-2 max-w-md text-xs leading-5 text-slate-400">
          Puedes seleccionar hasta {MAX_IMAGES} imágenes JPG, PNG o WebP.
          Máximo 5 MB por imagen.
        </span>

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={handleFileChange}
          disabled={files.length >= MAX_IMAGES}
          className="hidden"
        />
      </label>

      {files.length > 0 && (
        <>
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              {files.length} de {MAX_IMAGES} imágenes
            </p>

            <button
              type="button"
              onClick={() => onChange([])}
              className="text-xs text-red-500 transition hover:text-red-700"
            >
              Eliminar todas
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {files.map((file, index) => (
              <article
                key={`${file.name}-${file.lastModified}-${index}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={URL.createObjectURL(file)}
                  alt={`Vista previa ${index + 1}`}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-8">
                  <p className="truncate text-xs text-white">
                    {index === 0 ? "Portada" : `Imagen ${index + 1}`}
                  </p>
                </div>

                {index === 0 && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#d8b66e] px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-[#0d1c32]">
                    Portada
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  aria-label={`Eliminar imagen ${index + 1}`}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-100 transition hover:bg-red-600 sm:opacity-0 sm:group-hover:opacity-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}