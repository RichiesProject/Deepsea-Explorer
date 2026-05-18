import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const photos = [
  {
    src: "/images/fleet-drillship.png",
    alt: "7th Gen Drillship – Deep Explorer I",
    caption: "Deep Explorer I — 7th Generation Drillship, 12,000ft Water Depth",
    category: "Fleet",
  },
  {
    src: "/images/fleet-semi-sub.png",
    alt: "Semi-Submersible Platform – Ocean Titan",
    caption: "Ocean Titan — Column-Stabilised Semi-Submersible",
    category: "Fleet",
  },
  {
    src: "/images/fleet-heavy-lift.png",
    alt: "Heavy Lift & Pipelay Vessel – Subsea Vanguard",
    caption: "Subsea Vanguard — 4,000t Heavy Lift & Pipelay Vessel",
    category: "Operations",
  },
  {
    src: "/images/fleet-rov.png",
    alt: "Work-Class ROV – ROV Centurion",
    caption: "ROV Centurion — 150HP Work-Class ROV at 4,000m",
    category: "Subsea",
  },
  {
    src: "/images/fleet-psv.png",
    alt: "Platform Supply Vessel – Marine Supporter",
    caption: "Marine Supporter — DP2 Platform Supply Vessel",
    category: "Fleet",
  },
  {
    src: "/images/fleet-dsv.png",
    alt: "Diving Support Vessel – Atlas Diver",
    caption: "Atlas Diver — Saturation Diving Support Vessel",
    category: "Fleet",
  },
  {
    src: "/images/team-operations.png",
    alt: "Offshore operations crew on deck",
    caption: "Crew coordinating deck operations during an active campaign",
    category: "Operations",
  },
  {
    src: "/images/team-crew.png",
    alt: "Offshore crew briefing",
    caption: "Pre-operation safety briefing — zero tolerance for ambiguity",
    category: "Crew",
  },
  {
    src: "/images/training-development.png",
    alt: "Well-control simulation training",
    caption: "Well-control simulation training at our competency centre",
    category: "Training",
  },
  {
    src: "/images/safety-gloves.png",
    alt: "HSE personal protective equipment inspection",
    caption: "Rigorous PPE inspection — safety is non-negotiable offshore",
    category: "Safety",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Fleet: "bg-blue-900/60 text-blue-200",
  Operations: "bg-amber-900/60 text-amber-200",
  Subsea: "bg-cyan-900/60 text-cyan-200",
  Crew: "bg-emerald-900/60 text-emerald-200",
  Training: "bg-violet-900/60 text-violet-200",
  Safety: "bg-red-900/60 text-red-200",
};

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const prev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  }, []);

  const next = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % photos.length));
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, prev, next]);

  const col1 = photos.filter((_, i) => i % 3 === 0);
  const col2 = photos.filter((_, i) => i % 3 === 1);
  const col3 = photos.filter((_, i) => i % 3 === 2);

  const cols = [col1, col2, col3];
  const colOffsets = [0, 1, 2];

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary font-mono tracking-widest uppercase text-sm font-bold">Visual Record</span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">In the Field.</h2>
          <p className="text-muted-foreground text-lg">
            A window into our operations — from iron on deck to robotics in the deep. Every image a testament to precision, scale, and capability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cols.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-4">
              {col.map((photo) => {
                const globalIndex = photos.indexOf(photo);
                return (
                  <motion.button
                    key={photo.src}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: colOffsets[colIdx] * 0.08 }}
                    className="group relative overflow-hidden border border-border hover:border-primary/50 transition-colors cursor-pointer w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    onClick={() => openLightbox(globalIndex)}
                    aria-label={`Open photo: ${photo.alt}`}
                  >
                    <div className={`relative overflow-hidden ${globalIndex % 5 === 0 ? "h-72" : "h-52"}`}>
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-background/70 backdrop-blur-sm border border-primary/40 p-3">
                          <ZoomIn className="text-primary" size={22} />
                        </div>
                      </div>
                      <div className="absolute top-3 left-3">
                        <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 font-mono ${CATEGORY_COLORS[photo.category] ?? "bg-background/60 text-muted-foreground"}`}>
                          {photo.category}
                        </span>
                      </div>
                    </div>
                    <div className="px-3 py-2 bg-card">
                      <p className="text-muted-foreground text-xs font-mono leading-snug line-clamp-1">{photo.caption}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            key="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative overflow-hidden bg-card border border-border">
                <img
                  src={photos[lightboxIndex].src}
                  alt={photos[lightboxIndex].alt}
                  className="w-full max-h-[72vh] object-contain"
                />

                <button
                  className="absolute top-3 right-3 bg-background/80 backdrop-blur border border-border p-2 hover:bg-primary hover:border-primary transition-colors"
                  onClick={closeLightbox}
                  aria-label="Close"
                >
                  <X size={18} />
                </button>

                <button
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur border border-border p-2 hover:bg-primary hover:border-primary transition-colors"
                  onClick={(e) => { e.stopPropagation(); prev(); }}
                  aria-label="Previous"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur border border-border p-2 hover:bg-primary hover:border-primary transition-colors"
                  onClick={(e) => { e.stopPropagation(); next(); }}
                  aria-label="Next"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="bg-card border-x border-b border-border px-5 py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`shrink-0 text-xs font-bold uppercase tracking-wider px-2 py-0.5 font-mono ${CATEGORY_COLORS[photos[lightboxIndex].category] ?? "bg-muted text-muted-foreground"}`}>
                    {photos[lightboxIndex].category}
                  </span>
                  <p className="text-muted-foreground text-sm font-mono truncate">{photos[lightboxIndex].caption}</p>
                </div>
                <span className="shrink-0 text-muted-foreground/50 font-mono text-xs">
                  {lightboxIndex + 1} / {photos.length}
                </span>
              </div>

              <div className="flex gap-1.5 mt-3 overflow-x-auto pb-1">
                {photos.map((p, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.stopPropagation(); setLightboxIndex(i); }}
                    className={`shrink-0 w-12 h-9 overflow-hidden border-2 transition-colors ${
                      i === lightboxIndex ? "border-primary" : "border-transparent opacity-50 hover:opacity-75"
                    }`}
                  >
                    <img src={p.src} alt={p.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
