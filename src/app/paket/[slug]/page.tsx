"use client";

import { use } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  MapPin,
  Star,
  Users,
  Check,
  X,
  Calendar,
  MessageCircle,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import { packages } from "@/data";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { notFound } from "next/navigation";

export default function PaketDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const pkg = packages.find((p) => p.slug === slug);

  if (!pkg) {
    notFound();
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${pkg.image}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-transparent" />
        </div>

        <div className="container mx-auto px-4 h-full flex flex-col justify-end pb-12 relative z-10">
          {/* Back Button */}
          <Link
            href="/paket"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={20} />
            Kembali ke Paket
          </Link>

          <div className="flex items-center gap-2 text-secondary mb-2">
            <MapPin size={18} />
            <span className="font-medium">{pkg.destination}</span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-heading">
            {pkg.name}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-white/80">
            <span className="flex items-center gap-2">
              <Clock size={18} />
              {pkg.duration}
            </span>
            <span className="flex items-center gap-2">
              <Star size={18} className="text-secondary fill-secondary" />
              {pkg.rating} ({pkg.reviews} reviews)
            </span>
            <span className="flex items-center gap-2">
              <Users size={18} />
              Min. 2 pax
            </span>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <h2 className="text-2xl font-bold text-foreground mb-4 font-heading">
                  Tentang Paket
                </h2>
                <p className="text-foreground/70 leading-relaxed">{pkg.description}</p>

                {/* Highlights */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {pkg.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="px-4 py-2 bg-primary/10 text-primary rounded-full font-medium"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Itinerary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <h2 className="text-2xl font-bold text-foreground mb-6 font-heading">
                  Itinerary
                </h2>
                <div className="space-y-6">
                  {pkg.itinerary.map((day, index) => (
                    <div
                      key={day.day}
                      className="relative pl-8 pb-6 border-l-2 border-primary/20 last:border-l-0"
                    >
                      {/* Day Circle */}
                      <div className="absolute -left-4 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {day.day}
                      </div>

                      <div className="ml-4">
                        <h3 className="text-lg font-bold text-foreground mb-3">
                          Hari {day.day}: {day.title}
                        </h3>
                        <ul className="space-y-2">
                          {day.activities.map((activity, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-foreground/70"
                            >
                              <ChevronRight
                                size={16}
                                className="text-secondary mt-1 flex-shrink-0"
                              />
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Includes & Excludes */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="grid md:grid-cols-2 gap-6"
              >
                {/* Includes */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-foreground mb-4 font-heading flex items-center gap-2">
                    <Check className="text-green-500" size={20} />
                    Sudah Termasuk
                  </h3>
                  <ul className="space-y-3">
                    {pkg.includes.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-foreground/70"
                      >
                        <Check
                          size={16}
                          className="text-green-500 mt-1 flex-shrink-0"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Excludes */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-foreground mb-4 font-heading flex items-center gap-2">
                    <X className="text-red-500" size={20} />
                    Tidak Termasuk
                  </h3>
                  <ul className="space-y-3">
                    {pkg.excludes.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-foreground/70"
                      >
                        <X size={16} className="text-red-500 mt-1 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>

            {/* Sidebar - Booking Card */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg sticky top-28"
              >
                {/* Price */}
                <div className="mb-6 pb-6 border-b">
                  <span className="text-sm text-foreground/60">Harga mulai dari</span>
                  <div className="text-3xl font-bold text-primary font-heading">
                    {formatPrice(pkg.price)}
                    <span className="text-base font-normal text-foreground/60">
                      /pax
                    </span>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="space-y-4 mb-6 pb-6 border-b">
                  <div className="flex items-center gap-3">
                    <Clock className="text-primary" size={20} />
                    <div>
                      <span className="text-sm text-foreground/60 block">Durasi</span>
                      <span className="font-semibold">{pkg.duration}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="text-primary" size={20} />
                    <div>
                      <span className="text-sm text-foreground/60 block">
                        Min. Peserta
                      </span>
                      <span className="font-semibold">2 orang</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="text-primary" size={20} />
                    <div>
                      <span className="text-sm text-foreground/60 block">
                        Keberangkatan
                      </span>
                      <span className="font-semibold">Setiap hari</span>
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3">
                  <Button
                    href={`https://wa.me/6281234567890?text=Halo, saya tertarik dengan paket ${pkg.name}`}
                    variant="secondary"
                    size="lg"
                    className="w-full flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={20} />
                    Pesan via WhatsApp
                  </Button>
                  <Button
                    href="/custom-trip"
                    variant="outline"
                    size="lg"
                    className="w-full"
                  >
                    Custom Trip
                  </Button>
                </div>

                {/* Note */}
                <p className="text-xs text-foreground/50 text-center mt-4">
                  * Harga dapat berubah sewaktu-waktu. Hubungi kami untuk info terbaru.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Packages */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground mb-8 font-heading">
            Paket Wisata Lainnya
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages
              .filter((p) => p.id !== pkg.id)
              .slice(0, 3)
              .map((relatedPkg) => (
                <Link key={relatedPkg.id} href={`/paket/${relatedPkg.slug}`}>
                  <div className="group bg-background rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-40 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url('${relatedPkg.image}')` }}
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
                        {relatedPkg.name}
                      </h3>
                      <p className="text-sm text-foreground/60">{relatedPkg.duration}</p>
                      <p className="text-primary font-bold mt-2">
                        {formatPrice(relatedPkg.price)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
