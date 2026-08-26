// src/components/lab/LabServices.tsx
// ============================================================
// Services Section — Neumorphic + Glassmorphism Cards
// 3 layanan utama: Alat Lab, Jas Dokter, Jas Lab
// ============================================================
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/Container";

const services = [
  {
    title: "Alat Laboratorium Medis",
    description:
      "Perlengkapan laboratorium untuk kebutuhan klinik, praktik, pendidikan, dan fasilitas kesehatan, mulai dari pipet, corong kaca, gelas kimia, labu Erlenmeyer, tabung reaksi, gelas ukur, buret, neraca analitik, pH meter, Bunsen burner, hot plate stirrer, rak tabung reaksi, statif, klem, hingga berbagai alat laboratorium medis lainnya.",
    tags: ["Mikropipet", "Sentrifuge", "Tabung Reaksi", "Gelas Ukur", "Bunsen Burner"],
    gradient: "from-blue-500/8 via-cyan-500/5 to-transparent",
    iconBg: "from-blue-500/15 to-cyan-400/10",
    iconColor: "text-blue-600",
    borderHover: "hover:border-blue-300/40",
  },
  {
    title: "Jas Dokter & Pakaian Medis",
    description:
      "Menyediakan jas dokter (sneli) lengan pendek untuk praktik klinik/puskesmas dan lengan panjang untuk dokter spesialis. Tersedia potongan khusus pria (lurus) dan wanita (fit body). Sedia juga baju jaga (scrub) dan jas operasi (outer) berkualitas.",
    tags: ["Jas Dokter (Sneli)", "Jas Spesialis", "Baju Jaga (Scrub)", "Jas Operasi", "Pria & Wanita"],
    gradient: "from-violet-500/8 via-purple-500/5 to-transparent",
    iconBg: "from-violet-500/15 to-purple-400/10",
    iconColor: "text-violet-600",
    borderHover: "hover:border-violet-300/40",
  },
  {
    title: "Jas Lab Praktikum",
    description:
      "Jas laboratorium berwarna putih bersih berbahan katun atau poliester tebal. Dirancang khusus untuk melindungi pakaian dan tubuh dari paparan cairan kimia berbahaya maupun kuman saat melakukan pemeriksaan lab atau praktikum.",
    tags: ["Katun / Poliester", "Anti Kimia", "Lengan Panjang", "Standar Medis", "Lab & Kampus"],
    gradient: "from-emerald-500/8 via-teal-500/5 to-transparent",
    iconBg: "from-emerald-500/15 to-teal-400/10",
    iconColor: "text-emerald-600",
    borderHover: "hover:border-emerald-300/40",
  },
];

export const LabServices = () => {
  return (
    <section
      className="relative py-14 sm:py-28 overflow-hidden"
      aria-label="Layanan alat lab dan jas medis Nimas Medika"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/30 via-slate-50/80 to-white" />
        <div
          className="absolute top-0 right-[10%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.06),transparent_70%)]"
          style={{ animation: "breathe 10s ease-in-out infinite" }}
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
            LAYANAN NIMAS MEDIKA
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Kebutuhan Medis & Laboratorium{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4E71FF] to-[#8DD8FF]">
              Lengkap di Madiun
            </span>
          </h2>
          <p className="mt-3 sm:mt-4 text-gray-500 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Kami menyediakan alat kesehatan dan laboratorium lengkap di Madiun.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className={`group relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-8
                bg-white/50 backdrop-blur-xl
                border border-white/50 ${service.borderHover}
                shadow-[4px_4px_12px_rgba(0,0,0,0.05),-4px_-4px_12px_rgba(255,255,255,0.8)]
                hover:shadow-[8px_8px_24px_rgba(0,0,0,0.08),-8px_-8px_24px_rgba(255,255,255,0.9)]
                hover:-translate-y-1.5 transition-all duration-400`}
            >
              {/* Gradient overlay */}
              <div className={`absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />



              {/* Content */}
              <div className="relative">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5 sm:mb-6">{service.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-3 py-1 rounded-full
                        bg-white/80 backdrop-blur-sm text-slate-600
                        border border-slate-200/50
                        shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
