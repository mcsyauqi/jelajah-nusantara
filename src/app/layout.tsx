import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Jelajah Nusantara | Travel Agent Indonesia | Paket Wisata Bali Labuan Bajo",
  description: "Jelajah Nusantara Travel - Temukan Keajaiban Indonesia. Paket wisata lengkap ke destinasi terbaik Indonesia dengan pelayanan premium.",
  keywords: "travel agent indonesia, paket wisata bali, labuan bajo tour, raja ampat diving, bromo tour, yogyakarta trip",
  openGraph: {
    title: "Jelajah Nusantara Travel - Temukan Keajaiban Indonesia",
    description: "Paket wisata lengkap ke destinasi terbaik Indonesia dengan pelayanan premium.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
