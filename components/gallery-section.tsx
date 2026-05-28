"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Default images shown when database is empty
const defaultImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80",
    title: "Louange et Adoration",
    category: "Prière",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1609234656388-0ff363383899?w=800&q=80",
    title: "Communauté Africaine",
    category: "Communion",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&q=80",
    title: "Intercession",
    category: "Prière",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=800&q=80",
    title: "Étude Biblique",
    category: "Enseignement",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
    title: "Fraternité",
    category: "Communion",
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80",
    title: "Famille en Christ",
    category: "Communion",
  },
];

type GalleryImage = {
  id: number;
  url: string;
  title: string;
  category: string;
};

export function GallerySection({ images: dbImages }: { images?: GalleryImage[] }) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState("Tous");

  // Use database images if available, otherwise use defaults
  const galleryImages = dbImages && dbImages.length > 0 ? dbImages : defaultImages;

  const categories = ["Tous", "Prière", "Communion", "Enseignement"];
  
  const filteredImages = filter === "Tous" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);
  
  const goToPrev = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
    }
  };
  
  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === filteredImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === "ArrowRight") goToNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, filteredImages.length]);

  return (
    <section id="gallery" className="relative overflow-hidden bg-background py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-primary">
            Galerie
          </span>
          <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
            Notre <span className="text-primary">Communauté</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Découvrez les moments de grâce et de communion de notre famille spirituelle africaine.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                filter === cat
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-foreground/70 hover:border-primary/50 hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <motion.div 
          layout
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative cursor-pointer overflow-hidden rounded-xl"
                onClick={() => openLightbox(index)}
              >
                <div className="aspect-[4/3]">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
                  <span className="mb-1 inline-block rounded-full bg-primary/20 px-2 py-0.5 text-xs text-primary">
                    {image.category}
                  </span>
                  <h3 className="text-lg font-semibold text-white">{image.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
              aria-label="Fermer"
            >
              <X size={24} />
            </button>
            
            <button
              onClick={(e) => { e.stopPropagation(); goToPrev(); }}
              className="absolute left-4 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
              aria-label="Précédent"
            >
              <ChevronLeft size={28} />
            </button>
            
            <motion.img
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={filteredImages[selectedImage].url}
              alt={filteredImages[selectedImage].title}
              className="max-h-[85vh] max-w-full rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            
            <button
              onClick={(e) => { e.stopPropagation(); goToNext(); }}
              className="absolute right-4 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
              aria-label="Suivant"
            >
              <ChevronRight size={28} />
            </button>
            
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
              <span className="rounded-full bg-primary/20 px-3 py-1 text-sm text-primary">
                {filteredImages[selectedImage].category}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-white">
                {filteredImages[selectedImage].title}
              </h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
