import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sewa Bed Pasien Madiun - Nimas Medika (Segera Hadir)",
  description:
    "Layanan sewa bed pasien medis (ranjang rumah sakit) terlengkap di Madiun. Halaman ini sedang dalam tahap pengembangan.",
  robots: {
    index: false,
    follow: false,
  }
};

export default function SewaBedPasienPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-primary/20 selection:text-primary">
      <Header />
      
      <section className="relative pt-40 pb-20 sm:pt-48 sm:pb-32 min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Ambient Background */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 via-slate-50 to-white" />
          <div
            className="absolute top-[20%] left-[20%] w-[400px] h-[400px] rounded-full bg-[radial-gradient(closest-side,rgba(78,113,255,0.08),transparent_70%)]"
            style={{ animation: "breathe 8s ease-in-out infinite" }}
          />
        </div>

        <Container className="relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-4 sm:p-5 rounded-3xl bg-white/50 backdrop-blur-xl border border-white/50 shadow-sm mb-8">
            <svg 
              className="w-12 h-12 sm:w-16 sm:h-16 text-blue-500 animate-pulse" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Tahap{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Pengembangan
            </span>
          </h1>
          
          <p className="max-w-xl mx-auto text-base sm:text-lg text-gray-500 leading-relaxed mb-8">
            Halaman Layanan <strong className="font-semibold text-gray-800">Sewa Bed Pasien Madiun</strong> saat ini masih dalam proses desain dan pengembangan. Kami akan segera meluncurkannya!
          </p>

          <a 
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors shadow-md hover:shadow-lg active:scale-95"
          >
            Kembali ke Beranda
          </a>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
