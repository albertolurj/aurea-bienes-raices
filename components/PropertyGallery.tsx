"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export type GalleryImage = {
  id: string;
  image_url: string;
  alt_text: string | null;
  display_order: number;
};

type PropertyGalleryProps = {
  propertyTitle: string;
  coverImageUrl: string | null;
  images: GalleryImage[];
};

export default function PropertyGallery({
  propertyTitle,
  coverImageUrl,
  images,
}: PropertyGalleryProps) {
  const gallery = useMemo(() => {
    const combinedImages: GalleryImage[] = [];

    if (coverImageUrl) {
      combinedImages.push({
        id: "cover",
        image_url: coverImageUrl,
        alt_text: `Portada de ${propertyTitle}`,
        display_order: -1,
      });
    }

    images.forEach((image) => {
      const alreadyExists = combinedImages.some(
        (currentImage) =>
          currentImage.image_url === image.image_url,
      );

      if (!alreadyExists) {
        combinedImages.push(image);
      }
    });

    return combinedImages;
  }, [coverImageUrl, images, propertyTitle]);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const selectedImage = gallery[selectedIndex];

  function previousImage() {
    setSelectedIndex((currentIndex) =>
      currentIndex === 0
        ? gallery.length - 1
        : currentIndex - 1,
    );
  }

  function nextImage() {
    setSelectedIndex((currentIndex) =>
      currentIndex === gallery.length - 1
        ? 0
        : currentIndex + 1,
    );
  }

  useEffect(() => {
    if (!isLightboxOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, gallery.length]);

  if (!selectedImage) {
    return (
      <div className="flex min-h-[500px] items-center justify-center rounded-[2rem] bg-[#d8d3ca] text-[#6d737d]">
        Esta propiedad todavía no tiene imágenes.
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[1fr_240px]">
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="group relative min-h-[500px] overflow-hidden rounded-[2rem] bg-[#d8d3ca] text-left md:min-h-[680px]"
          aria-label="Abrir galería en pantalla completa"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={selectedImage.id}
              src={selectedImage.image_url}
              alt={
                selectedImage.alt_text ??
                `Fotografía de ${propertyTitle}`
              }
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/5" />

          <span className="absolute bottom-6 right-6 flex items-center gap-2 rounded-full bg-white/90 px-5 py-3 text-sm font-medium text-[#16233b] shadow-xl backdrop-blur-md transition group-hover:bg-[#d1b477]">
            <Expand className="h-4 w-4" />
            Ver galería
          </span>

          <span className="absolute bottom-6 left-6 rounded-full bg-black/50 px-4 py-2 text-xs text-white backdrop-blur-md">
            {selectedIndex + 1} / {gallery.length}
          </span>
        </button>

        {gallery.length > 1 && (
          <div className="grid grid-cols-3 gap-3 lg:max-h-[680px] lg:grid-cols-1 lg:overflow-y-auto lg:pr-2">
            {gallery.map((image, index) => {
              const isSelected = index === selectedIndex;

              return (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl border-2 transition ${
                    isSelected
                      ? "border-[#d1b477] shadow-lg"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.image_url}
                    alt={
                      image.alt_text ??
                      `Fotografía ${index + 1} de ${propertyTitle}`
                    }
                    className="h-full w-full object-cover"
                  />

                  {isSelected && (
                    <span className="absolute inset-0 bg-[#d1b477]/10" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-[#050b14]/95 px-4 py-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-[#16233b]"
              aria-label="Cerrar galería"
            >
              <X className="h-5 w-5" />
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    previousImage();
                  }}
                  className="absolute left-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-[#16233b] md:left-8"
                  aria-label="Imagen anterior"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-[#16233b] md:right-8"
                  aria-label="Imagen siguiente"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <motion.div
              key={selectedImage.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              className="flex h-full max-h-[90vh] w-full max-w-6xl items-center justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedImage.image_url}
                alt={
                  selectedImage.alt_text ??
                  `Fotografía de ${propertyTitle}`
                }
                className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
              />
            </motion.div>

            <span className="absolute bottom-5 rounded-full bg-white/10 px-4 py-2 text-sm text-white">
              {selectedIndex + 1} de {gallery.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}