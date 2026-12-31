// src/components/TrustGallery.tsx — versi final rapi & ringan (modal global + drag)
"use client";

import React, { useEffect, useRef, useState, memo } from "react";
import { Container } from "./Container";
import Image from "next/image";
import { m, LazyMotion, domAnimation, AnimatePresence } from "framer-motion";
import { Award, Package, Star } from "lucide-react";

// ====== Gambar Moodboard ======
// TODO: ganti src dengan gambar real produk/etalase, simpan di /public/images
const IMAGES = [
  {
    src: "/images/toko alkes madiun.avif",
    alt: "Produk kesehatan unggulan",
    ratio: "aspect-[4/5]", // portrait
  },
  {
    src: "/images/toko alkes madiun (3)_8_11zon.avif",
    alt: "Etalase alat kesehatan modern",
    ratio: "aspect-[1/1]", // square
  },
  {
    src: "/images/alkes madiun 8.avif",
    alt: "Tabung oksigen ready",
    ratio: "aspect-[3/4]", // portrait
  },
  {
    src: "/images/pengiriman alkes 2.avif",
    alt: "Interior apotek modern",
    ratio: "aspect-[16/10]", // landscape
  },
  {
    src: "/images/alkes madiun9.avif",
    alt: "Perlengkapan medis lengkap",
    ratio: "aspect-[4/3]", // landscape medium
  },
  {
    src: "/images/pesan-antar-alat-kesehatan-di-madiun.avif",
    alt: "Layanan cek kesehatan",
    ratio: "aspect-[1/1]", // square
  },
  {
    src: "/images/tabung oksigen di madiun.avif",
    alt: "Pesan antar cepat",
    ratio: "aspect-[5/7]", // portrait tipis
  },
  {
    src: "/images/toko alat kesehatan di madiun nimas medika.avif",
    alt: "Produk farmasi pilihan",
    ratio: "aspect-[16/9]", // wide landscape
  },
  {
    src: "/images/jual-jas-dokter-madiun.avif",
    alt: "Lemari jas dokter di toko Nimas Medika Madiun",
    ratio: "aspect-[3/4]", // portrait
  },
  {
    src: "/images/alkes madiun shopee.avif",
    alt: "Alat medis rumah sakit",
    ratio: "aspect-[4/3]", // landscape medium
  },
  {
    src: "/images/oxican di madiun.avif",
    alt: "Toko alat kesehatan Nimas Medika",
    ratio: "aspect-[16/10]", // landscape
  },
  {
    src: "/images/alat-lab-madiun-nimas-medika.avif",
    alt: "Perlengkapan gelas alat laboratorium di Nimas Medika Madiun",
    ratio: "aspect-[1/1]", // square
  },
];

const stats = [
  { name: "Ready Stock", value: "Sejak 2001", icon: Award },
  { name: "Order Online", value: "1000+ Produk", icon: Package },
  { name: "Antar Cepat", value: "Rating 4.8", icon: Star },
];

// ====== Kartu Gambar dengan Neon Glow (STATELESS) ======
// - Tidak ada state modal di sini → ringan dan tidak re-render saat modal dibuka
// - onOpen dipanggil untuk membuka modal global di parent
interface GlowCardProps {
  src: string;
  alt: string;
  ratio?: string;
  i?: number;
  onOpen: (img: { src: string; alt: string }) => void;
}

const GlowCard: React.FC<GlowCardProps> = memo(
  ({ src, alt, ratio = "aspect-[4/5]", i = 0, onOpen }) => {
    return (
      <m.div
        custom={i}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        whileHover={{
          y: -6,
          rotate: -0.5,
          transition: { type: "spring", stiffness: 260, damping: 18 },
        }}
        className={`group relative ${ratio} w-full rounded-3xl cursor-zoom-in break-inside-avoid mb-4 sm:mb-6 inline-block`}
        onClick={() => onOpen({ src, alt })}
      >
        {/* Neon Glow Biru */}
        <div
          className="pointer-events-none absolute -inset-2 -z-10 rounded-[34px] blur-2xl opacity-50 \
           bg-[conic-gradient(from_40deg,#4E71FF,#8DD8FF,#BBFBFF,#4E71FF)] \
           group-hover:opacity-80 transition-opacity duration-500"
        />

        {/* Frame Glass */}
        <div className="relative h-full w-full overflow-hidden rounded-3xl ring-1 ring-slate-200 bg-white/70 backdrop-blur-md shadow-[0_8px_30px_rgba(78,113,255,0.15)]">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" // Optimasi: Gambar grid harus disesuaikan dengan proporsi kolom
            className="object-cover transition-transform duration-700 group-hover:scale-110" // Ide UI: Efek zoom perlahan ke dalam (Ken Burns) saat disentuh
            loading="lazy"
          />
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/30 via-black/10 to-transparent" />
        </div>
      </m.div>
    );
  },
);
GlowCard.displayName = "GlowCard";

// ====== Komponen Utama — TrustGallery ======
// - Satu modal global (lebih hemat render & listener)
// - Tutup modal: klik area gelap / tombol ✕ / tekan Esc
// - Gambar pada modal bisa digeser (drag) dengan framer-motion
export const TrustGallery: React.FC = () => {
  const [lightbox, setLightbox] = useState<{
    open: boolean;
    src: string;
    alt: string;
  }>({ open: false, src: "", alt: "" });
  const containerRef = useRef<HTMLDivElement | null>(null); // batas drag

  // Tutup modal pakai Esc
  useEffect(() => {
    if (!lightbox.open) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setLightbox((v) => ({ ...v, open: false }));
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightbox.open]);

  return (
    <LazyMotion features={domAnimation}>
      <section
        className="relative isolate overflow-hidden bg-white py-24 sm:py-32 text-gray-900"
        aria-label="Galeri Produk & Bukti Pelayanan Nimas Medika"
      >
        {/* Dekorasi Radial */}
        <div aria-hidden className="absolute inset-0">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-[40rem] w-[40rem] rounded-full opacity-40 bg-[radial-gradient(closest-side,rgba(141,216,255,0.3),transparent_70%)]" />
          <div className="absolute -bottom-20 -right-16 h-[36rem] w-[36rem] rounded-full opacity-40 bg-[radial-gradient(closest-side,rgba(78,113,255,0.25),transparent_70%)]" />
        </div>

        <Container>
          {/* Headline */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="capitalize font-heading text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#2C5BFF] via-[#4E71FF] to-[#8DD8FF]">
              Pusat Alat Kesehatan Terlengkap & Layanan Oksigen di Madiun.
            </h2>
            {/* <p className="mt-3 text-base sm:text-lg text-slate-600">
            Satu tempat, kebutuhanmu beres!
          </p> */}
          </m.div>

          {/* Social Proof Chips */}
          <div className="mt-10 flex flex-wrap justify-center gap-5">
            {stats.map((s, i) => (
              <m.div
                key={s.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.1 }}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-slate-800 bg-white/70 backdrop-blur ring-1 ring-slate-200 shadow-sm hover:shadow-[0_0_20px_rgba(78,113,255,0.25)] transition-all cursor-default"
              >
                <span
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#2C5BFF] via-[#4E71FF] to-[#8DD8FF] text-white"
                  aria-hidden="true"
                >
                  <s.icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{s.value}</span>
                <span className="text-slate-500">• {s.name}</span>
              </m.div>
            ))}
          </div>

          {/* Grid Moodboard */}
          <div className="mt-14 sm:mt-16">
            <m.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="columns-2 sm:columns-3 lg:columns-4 gap-4 sm:gap-6"
            >
              {IMAGES.map((img, i) => (
                <GlowCard
                  key={i}
                  src={img.src}
                  alt={img.alt}
                  ratio={img.ratio}
                  i={i}
                  onOpen={(imgData) => setLightbox({ open: true, ...imgData })}
                />
              ))}
            </m.div>

            {/* CTA Ringkas */}
            <m.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mx-auto mt-10 flex justify-center"
            >
              <a
                href="https://wa.me/628123436075" // Arahkan ke WhatsApp atau halaman valid lainnya
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tanya stok atau konsultasi produk Nimas Medika via WhatsApp"
                className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#2C5BFF] via-[#4E71FF] to-[#8DD8FF] shadow-[0_0_28px_rgba(78,113,255,0.45)] hover:shadow-[0_0_44px_rgba(141,216,255,0.65)] transition-all active:scale-[0.98]"
              >
                Scroll Foto
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </m.div>
          </div>
        </Container>

        {/* ===== Modal Global (klik luar/tombol/Esc untuk tutup) ===== */}
        <AnimatePresence>
          {lightbox.open && (
            <m.div
              className="fixed inset-0 bg-black/50 flex justify-center items-center z-[100]"
              onClick={() => setLightbox((v) => ({ ...v, open: false }))}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Batas drag */}
              <div
                ref={containerRef}
                className="relative w-[90vw] h-[90vh] max-w-[1200px] max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <m.div
                  drag
                  dragConstraints={containerRef}
                  dragElastic={0.2}
                  dragMomentum
                  className="cursor-grab active:cursor-grabbing select-none"
                >
                  <Image
                    src={lightbox.src}
                    alt={lightbox.alt || "Enlarged view Nimas Medika"} // Alt text yang ramah SEO
                    width={1200}
                    height={1200}
                    className="rounded-2xl max-h-[90vh] w-auto h-auto object-contain shadow-[0_0_50px_rgba(0,0,0,0.5)]" // Ide UI: Tambahkan shadow pekat agar gambar "mengambang"
                    priority // Saat modal terbuka, gambar harus segera dimuat
                  />
                </m.div>

                <button
                  onClick={() => setLightbox((v) => ({ ...v, open: false }))}
                  className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-full shadow"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </section>
    </LazyMotion>
  );
};

export default TrustGallery;
