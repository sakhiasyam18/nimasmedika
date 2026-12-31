// src/app/layanan/alat-lab-madiun-dan-jas-dokter-jas-lab/page.tsx
// ============================================================
// Halaman landing page Alat Lab & Jas Medis Madiun
// Premium Glassmorphism + Neumorphism + Ambient Design
// ============================================================
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LabHero } from "@/components/lab/LabHero";
import { LabBrands } from "@/components/lab/LabBrands";
import { LabServices } from "@/components/lab/LabServices";
import { LabWhyChoose } from "@/components/lab/LabWhyChoose";
import { LabCatalog } from "@/components/lab/LabCatalog";
import { ServiceArea } from "@/components/oksigen/ServiceArea";
import { LabFAQ } from "@/components/lab/LabFAQ";

const SITE_URL = "https://nimasmedika.com";
const PAGE_PATH = "/layanan/alat-lab-madiun-dan-jas-dokter-jas-lab";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const LAB_OG_IMAGE = `${SITE_URL}/images/labu-erlenmeyer-pyrex-duran-iwaki-madiun.avif`;

export const metadata: Metadata = {
  title: "Jual Alat Lab & Jas Dokter Madiun | Nimas Medika",
  description:
    "Jual alat lab medis (Pyrex, Duran, Iwaki), jas dokter, dan jas lab praktikum di Madiun. Original, siap coba di toko, bisa antar. Buka 06.00–22.00 WIB.",
  keywords: [
    "alat lab madiun",
    "jual alat laboratorium madiun",
    "jas dokter madiun",
    "jas lab madiun",
    "alat kesehatan laboratorium madiun",
    "nimas medika alat lab",
    "jual jas dokter madiun",
    "toko alat lab madiun",
    "pyrex madiun",
    "alat lab praktikum madiun",
  ],
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Nimas Medika Alkes",
    title: "Jual Alat Lab & Jas Dokter Madiun | Nimas Medika",
    description:
      "Toko alat laboratorium (Pyrex, Duran, Iwaki), jas dokter, dan jas lab praktikum di Madiun. Original, bisa dicoba di toko, siap antar.",
    url: PAGE_URL,
    images: [
      {
        url: LAB_OG_IMAGE,
        width: 4000,
        height: 3000,
        alt: "Etalase labu erlenmeyer Pyrex, Schott Duran, Iwaki, dan alat lab di Nimas Medika Madiun",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jual Alat Lab & Jas Dokter Madiun | Nimas Medika",
    description:
      "Stok lengkap alat laboratorium medis, jas dokter (sneli), dan jas lab praktikum di Madiun. Buka setiap hari 06.00–22.00 WIB.",
    images: [LAB_OG_IMAGE],
  },
};

const catalogSchemaItems = [
  {
    name: "Tabung Reaksi & Gelas Laboratorium",
    image: `${SITE_URL}/images/etalase-alat-laboratorium-medis-madiun.avif`,
  },
  {
    name: "Jas Dokter Lengan Panjang",
    image: `${SITE_URL}/images/jas-dokter-lengan-panjang-madiun.avif`,
  },
  {
    name: "Jas Laboratorium Anti Kimia",
    image: `${SITE_URL}/images/lemari-display-jas-dokter-jas-lab-madiun.avif`,
  },
  {
    name: "Labu Erlenmeyer & Alat Ukur Presisi",
    image: `${SITE_URL}/images/labu-erlenmeyer-pyrex-duran-iwaki-madiun.avif`,
  },
  {
    name: "Gelas Ukur & Pipet Laboratorium",
    image: `${SITE_URL}/images/gelas-ukur-kaca-laboratorium-madiun.avif`,
  },
  {
    name: "Jas Dokter Lengan Pendek",
    image: `${SITE_URL}/images/jas-dokter-lengan-pendek-madiun.avif`,
  },
  {
    name: "Gelas Beaker Pyrex & Perlengkapan Lab",
    image: `${SITE_URL}/images/gelas-beaker-pyrex-500ml-madiun.avif`,
  },
  {
    name: "Jas Lab Praktikum Kampus",
    image: `${SITE_URL}/images/jas-lab-praktikum-kampus-madiun.avif`,
  },
];

export default function AlatLabPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "MedicalBusiness"],
        "@id": `${PAGE_URL}#business`,
        name: "Nimas Medika Alkes – Alat Lab & Jas Dokter Madiun",
        description:
          "Jual alat laboratorium medis, jas dokter, dan jas lab di Madiun. Stok lengkap dari brand Pyrex, Schott Duran, Iwaki, original bersertifikat KEMENKES.",
        url: PAGE_URL,
        telephone: "+628123436075",
        priceRange: "$$",
        image: catalogSchemaItems.map((item) => item.image),
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jl. Kapten Tendean No. 68, Demangan, Kec. Taman",
          addressLocality: "Madiun",
          addressRegion: "Jawa Timur",
          postalCode: "63136",
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -7.6358,
          longitude: 111.5332,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "06:00",
          closes: "22:00",
        },
        areaServed: [
          { "@type": "City", name: "Kota Madiun" },
          { "@type": "AdministrativeArea", name: "Kabupaten Madiun" },
        ],
        sameAs: [
          "https://maps.app.goo.gl/ZajN9TRUo8KvFyn8A",
          "https://instagram.com/nimasmedika",
          "https://www.youtube.com/@alatkesehatanmadiun",
          "https://www.tiktok.com/@alkesmadiun",
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Alat Lab & Jas Dokter Madiun",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Katalog Alat Lab & Jas Medis Nimas Medika Madiun",
        itemListElement: catalogSchemaItems.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.name,
          image: item.image,
          url: `${PAGE_URL}#katalog`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Apakah Nimas Medika menjual alat laboratorium di Madiun?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, Nimas Medika Alkes menyediakan berbagai perlengkapan dan instrumen laboratorium medis secara lengkap di wilayah Madiun. Mulai dari mikropipet, sentrifuge, tabung reaksi, autoklaf, hingga gelas ukur. Kami siap melayani pengadaan alat lab untuk kebutuhan rumah sakit, klinik, puskesmas, maupun praktikum kampus.",
            },
          },
          {
            "@type": "Question",
            name: "Jas dokter ukuran apa saja yang tersedia di Nimas Medika Madiun?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Nimas Medika menyediakan jas dokter (sneli) dalam berbagai ukuran mulai dari S, M, L, XL, hingga XXL (big size), dengan potongan khusus lurus untuk pria dan fit-body untuk wanita. Tersedia varian jas lengan pendek untuk praktik klinik harian, dan lengan panjang untuk dokter spesialis.",
            },
          },
          {
            "@type": "Question",
            name: "Berapa harga jas lab di Madiun?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Harga jas lab praktikum di Nimas Medika sangat terjangkau, cocok untuk kantong mahasiswa maupun pembelian grosir untuk instansi kesehatan. Mulai harga Rp 100.000 hingga Rp 300.000. Kami menyediakan jas lab berbahan tebal (katun & poliester) yang tahan kimia.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah bisa memesan jas medis & alat lab dari luar kota Madiun?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tentu saja! Nimas Medika melayani pemesanan online untuk alat laboratorium, jas dokter, jas operasi, dan baju jaga (scrub), dengan pengiriman yang aman ke seluruh wilayah Indonesia (termasuk Ngawi, Magetan, Ponorogo, Pacitan). Atau Kunjungi nimasmedika di shopee.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah produk jas dokter dan alat lab di Nimas Medika original?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Semua alat lab dan baju medis yang kami jual dijamin 100% original, memenuhi standar klinis, dan memiliki sertifikasi izin edar KEMENKES RI. Kami berkomitmen untuk selalu menyediakan alat kesehatan yang akurat, aman, dan awet untuk operasional harian tenaga kesehatan.",
            },
          },
          {
            "@type": "Question",
            name: "Bagaimana cara memesan jas lab atau alat lab di Nimas Medika?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pemesanan sangat mudah! Anda bisa berbelanja langsung ke toko fisik Nimas Medika Alkes di Jl. Kapten Tendean No. 68, Madiun. Untuk lebih praktis, Anda bisa pesan instan via WhatsApp (melayani pesan-antar/delivery area Madiun). Toko kami buka setiap hari Senin-Minggu dari jam 06.00 - 22.00 WIB.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container>
        <Header />
        <main className="relative bg-white text-gray-900">
          <LabHero />
          <LabBrands />
          <LabServices />
          <LabWhyChoose />
          <LabCatalog />
          <ServiceArea />
          <LabFAQ />
        </main>
        <Footer />
      </Container>
    </>
  );
}
