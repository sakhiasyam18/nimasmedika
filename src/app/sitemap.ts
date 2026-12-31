import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://nimasmedika.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        "https://nimasmedika.com/images/jual-alat-lab-madiun.avif",
        "https://nimasmedika.com/images/alat-lab-madiun-nimas-medika.avif",
        "https://nimasmedika.com/images/jual-jas-dokter-madiun.avif",
      ],
    },
    {
      url: "https://nimasmedika.com/layanan/alat-lab-madiun-dan-jas-dokter-jas-lab",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        "https://nimasmedika.com/images/labu-erlenmeyer-pyrex-duran-iwaki-madiun.avif",
        "https://nimasmedika.com/images/etalase-alat-laboratorium-medis-madiun.avif",
        "https://nimasmedika.com/images/jas-dokter-lengan-panjang-madiun.avif",
        "https://nimasmedika.com/images/lemari-display-jas-dokter-jas-lab-madiun.avif",
        "https://nimasmedika.com/images/gelas-ukur-kaca-laboratorium-madiun.avif",
        "https://nimasmedika.com/images/jas-dokter-lengan-pendek-madiun.avif",
        "https://nimasmedika.com/images/gelas-beaker-pyrex-500ml-madiun.avif",
        "https://nimasmedika.com/images/jas-lab-praktikum-kampus-madiun.avif",
        "https://nimasmedika.com/images/erlenmeyer-schott-duran-iwaki-madiun.avif",
        "https://nimasmedika.com/images/alat-lab-madiun-nimas-medika.avif",
      ],
    },
    {
      url: "https://nimasmedika.com/layanan/oksigen",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://nimasmedika.com/tentang-kami",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
