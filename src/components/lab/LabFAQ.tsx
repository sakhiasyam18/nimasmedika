// src/components/lab/LabFAQ.tsx
// ============================================================
// FAQ Section — Glassmorphic Accordion + SEO keywords
// ============================================================
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { Container } from "@/components/Container";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const faqs = [
  {
    question: "Apakah Nimas Medika menjual alat laboratorium di Madiun?",
    answer:
      "Ya, Nimas Medika Alkes menyediakan berbagai perlengkapan dan instrumen laboratorium medis secara lengkap di wilayah Madiun. Mulai dari mikropipet, sentrifuge, tabung reaksi, autoklaf, hingga gelas ukur. Kami siap melayani pengadaan alat lab untuk kebutuhan rumah sakit, klinik, puskesmas, maupun praktikum kampus.",
  },
  {
    question: "Jas dokter ukuran apa saja yang tersedia di Nimas Medika Madiun?",
    answer:
      "Nimas Medika menyediakan jas dokter (sneli) dalam berbagai ukuran mulai dari S, M, L, XL, hingga XXL (big size), dengan potongan khusus lurus untuk pria dan fit-body untuk wanita. Tersedia varian jas lengan pendek untuk praktik klinik harian, dan lengan panjang untuk dokter spesialis.",
  },
  {
    question: "Berapa harga jas lab di Madiun?",
    answer:
      "Harga jas lab praktikum di Nimas Medika sangat terjangkau, cocok untuk kantong mahasiswa maupun pembelian grosir untuk instansi kesehatan. Mulai harga Rp 100.000 hingga Rp 300.000. Kami menyediakan jas lab berbahan tebal (katun & poliester) yang tahan kimia.",
  },
  {
    question: "Apakah bisa memesan jas medis & alat lab dari luar kota Madiun?",
    answer:
      "Tentu saja! Nimas Medika melayani pemesanan online untuk alat laboratorium, jas dokter, jas operasi, dan baju jaga (scrub), dengan pengiriman yang aman ke seluruh wilayah Indonesia (termasuk Ngawi, Magetan, Ponorogo, Pacitan). Atau Kunjungi nimasmedika di shopee.",
  },
  {
    question: "Apakah produk jas dokter dan alat lab di Nimas Medika original?",
    answer:
      "Semua alat lab dan baju medis yang kami jual dijamin 100% original, memenuhi standar klinis, dan memiliki sertifikasi izin edar KEMENKES RI. Kami berkomitmen untuk selalu menyediakan alat kesehatan yang akurat, aman, dan awet untuk operasional harian tenaga kesehatan.",
  },
  {
    question: "Bagaimana cara memesan jas lab atau alat lab di Nimas Medika?",
    answer:
      "Pemesanan sangat mudah! Anda bisa berbelanja langsung ke toko fisik Nimas Medika Alkes di Jl. Kapten Tendean No. 68, Madiun. Untuk lebih praktis, Anda bisa pesan instan via WhatsApp (melayani pesan-antar/delivery area Madiun). Toko kami buka setiap hari Senin-Minggu dari jam 06.00 - 22.00 WIB.",
  },
];

const FAQItem = ({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <div
    className={`rounded-2xl overflow-hidden transition-all duration-300
      bg-white/50 backdrop-blur-xl border
      shadow-[3px_3px_10px_rgba(0,0,0,0.04),-3px_-3px_10px_rgba(255,255,255,0.7)]
      ${isOpen
        ? "border-blue-200/40 shadow-[4px_4px_16px_rgba(0,0,0,0.06),-4px_-4px_16px_rgba(255,255,255,0.8)]"
        : "border-white/50 hover:border-blue-100/40"
      }`}
  >
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between gap-3 sm:gap-4 px-4 py-4 sm:px-6 sm:py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset"
      aria-expanded={isOpen}
    >
      <span className="font-semibold text-gray-900 text-xs sm:text-sm leading-snug">{question}</span>
      <motion.span
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.25 }}
        className={`flex-shrink-0 transition-colors duration-300 ${isOpen ? "text-primary" : "text-gray-400"}`}
      >
        <ChevronDown className="h-5 w-5" />
      </motion.span>
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="px-4 pb-4 sm:px-6 sm:pb-5 text-xs sm:text-sm text-gray-500 leading-relaxed border-t border-slate-100/80 pt-3 sm:pt-4">
            {answer}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export const LabFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-14 sm:py-28 overflow-hidden" aria-label="FAQ alat laboratorium dan jas medis Madiun">
      {/* Ambient background */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/20 via-white to-slate-50/30" />
        <div
          className="absolute top-[30%] right-[10%] w-[400px] h-[400px] rounded-full bg-[radial-gradient(closest-side,rgba(78,113,255,0.08),transparent_70%)]"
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
            FAQ
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Pertanyaan yang Sering{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4E71FF] to-[#8DD8FF]">
              Ditanyakan
            </span>
          </h2>
          <p className="mt-3 sm:mt-4 text-gray-500 max-w-2xl mx-auto text-sm sm:text-base">
            Tidak menemukan jawaban? Langsung tanya kami via WhatsApp, kami siap bantu!
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
            >
              <FAQItem
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href={buildWhatsAppUrl("Halo, saya ingin bertanya seputar alat lab dan jas medis di Nimas Medika Madiun.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-6 py-2.5
              bg-white/60 backdrop-blur-xl border border-white/50
              shadow-[3px_3px_8px_rgba(0,0,0,0.04),-3px_-3px_8px_rgba(255,255,255,0.7)]
              text-sm font-semibold text-slate-700
              hover:shadow-[4px_4px_12px_rgba(0,0,0,0.06),-4px_-4px_12px_rgba(255,255,255,0.8)]
              hover:border-primary/30
              transition-all hover:scale-[1.02] focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            Tanya via WhatsApp
          </a>
        </motion.div>
      </Container>
    </section>
  );
};
