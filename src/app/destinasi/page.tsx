"use client";

import { motion } from "framer-motion";
import { MapPin, ChevronRight } from "lucide-react";
import { destinations } from "@/data";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function DestinasiPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading"
          >
            Destinasi Wisata
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Jelajahi keindahan Indonesia dari Sabang sampai Merauke
          </motion.p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((destination, index) => (
              <motion.div
                key={destination.id}
                id={destination.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="scroll-mt-32"
              >
                <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: `url('${destination.image}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 text-secondary mb-2">
                        <MapPin size={16} />
                        <span className="text-sm font-medium">{destination.tagline}</span>
                      </div>
                      <h2 className="text-2xl font-bold text-white font-heading">
                        {destination.name}
                      </h2>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-foreground/70 mb-4">{destination.description}</p>

                    {/* Highlights */}
                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-foreground mb-3">
                        Destinasi Populer:
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {destination.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <Link
                      href={`/paket?destination=${destination.id}`}
                      className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                    >
                      Lihat Paket
                      <ChevronRight size={18} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4 font-heading">
            Tidak Menemukan Destinasi yang Anda Cari?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Kami dapat membantu Anda merencanakan perjalanan ke lebih dari 150 destinasi di seluruh Indonesia
          </p>
          <Button href="/custom-trip" variant="secondary" size="lg">
            Custom Trip Sekarang
          </Button>
        </div>
      </section>
    </>
  );
}
