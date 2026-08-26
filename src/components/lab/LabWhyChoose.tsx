// src/components/lab/LabWhyChoose.tsx
// ============================================================
// Why Choose Section — Glassmorphic cards with ambient glow
// ============================================================
"use client";

import React from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Package, MessageCircle, MapPin, Clock, Tag } from "lucide-react";
import { Container } from "@/components/Container";

const reasons = [
  {
    icon: BadgeCheck,
    title: "Produk Original & Tersertifikasi",
    description: "Semua alat laboratorium dan instrumen medis yang kami jual dijamin 100% keasliannya dan memiliki sertifikasi standar kesehatan resmi.",
  },
  {
    icon: Package,
    title: "Stok Lengkap & Siap Kirim",
    description: "Dari jas dokter (sneli), baju jaga (scrub), jas lab, hingga tabung reaksi tersedia lengkap dan siap diantar ke lokasi Anda di Madiun.",
  },
  {
    icon: MessageCircle,
    title: "Konsultasi Gratis via WhatsApp",
    description: "Bingung memilih ukuran jas atau spesifikasi alat lab? Jangan ragu hubungi admin kami untuk konsultasi kebutuhan medis Anda secara gratis.",
  },
  {
    icon: MapPin,
    title: "Toko Fisik di Madiun",
    description: "Kunjungi langsung toko Nimas Medika Alkes di Jl. Kapten Tendean No. 68, Taman, Madiun untuk mengecek dan mencoba kualitas barang.",
  },
  {
    icon: Clock,
    title: "Buka Setiap Hari 06.00–22.00",
    description: "Kami siap sedia melayani kebutuhan darurat alat medis, jas praktikum, maupun tabung oksigen setiap hari dari pagi hingga malam.",
  },
  {
    icon: Tag,
    title: "Harga Terjangkau & Transparan",
    description: "Dapatkan harga grosir dan eceran terbaik untuk mahasiswa praktikum maupun pengadaan alat klinik, tanpa biaya tersembunyi.",
  },
];

export const LabWhyChoose = () => {
  return (
    <section
      className="relative py-14 sm:py-28 overflow-hidden"
      aria-label="Mengapa memilih Nimas Medika untuk alat lab dan jas medis"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/30 via-white to-slate-50/50" />
        <div
          className="absolute top-[20%] left-[5%] w-[450px] h-[450px] rounded-full bg-[radial-gradient(closest-side,rgba(78,113,255,0.10),transparent_70%)]"
          style={{ animation: "breathe 10s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] rounded-full bg-[radial-gradient(closest-side,rgba(141,216,255,0.10),transparent_70%)]"
          style={{ animation: "breathe 12s ease-in-out infinite 3s" }}
        />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-widest mb-2 sm:mb-3">
            Mengapa Nimas Medika?
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Kebutuhan Alat Lab & Jas Dokter{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4E71FF] to-[#8DD8FF]">
              Terlengkap di Madiun
            </span>
          </h2>

        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative"
            >
              {/* Ambient glow on hover */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-blue-400/0 to-cyan-400/0 group-hover:from-blue-400/10 group-hover:to-cyan-400/5 blur-xl transition-all duration-500 pointer-events-none" />

              <div
                className="relative flex items-start gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl
                  bg-white/50 backdrop-blur-xl border border-white/50
                  shadow-[4px_4px_12px_rgba(0,0,0,0.04),-4px_-4px_12px_rgba(255,255,255,0.7)]
                  hover:shadow-[6px_6px_20px_rgba(0,0,0,0.07),-6px_-6px_20px_rgba(255,255,255,0.9)]
                  hover:bg-white/70 hover:border-blue-200/40
                  hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="flex-shrink-0 grid place-items-center h-10 w-10 sm:h-12 sm:w-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 text-primary shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
                  <reason.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1.5">{reason.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{reason.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
