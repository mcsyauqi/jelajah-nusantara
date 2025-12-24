"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, Star, Users, ChevronRight } from "lucide-react";
import { packages } from "@/data";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function PackagesGrid() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4"
          >
            Paket Wisata
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-heading"
          >
            Pilihan Paket Terbaik
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/70 max-w-2xl mx-auto"
          >
            Paket wisata lengkap dengan harga terbaik. Semua sudah termasuk transportasi, akomodasi, makan, dan guide.
          </motion.p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/paket/${pkg.slug}`}>
                <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: `url('${pkg.image}')` }}
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-white text-sm font-semibold rounded-full">
                      {pkg.destination}
                    </div>
                    <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 bg-white/90 rounded-full">
                      <Star size={14} className="text-secondary fill-secondary" />
                      <span className="text-sm font-semibold">{pkg.rating}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold text-foreground mb-2 font-heading group-hover:text-primary transition-colors">
                      {pkg.name}
                    </h3>

                    <div className="flex items-center gap-4 text-sm text-foreground/60 mb-4">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {pkg.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users size={14} />
                        Min. 2 pax
                      </span>
                    </div>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {pkg.highlights.slice(0, 3).map((highlight) => (
                        <span
                          key={highlight}
                          className="px-2 py-1 bg-primary/5 text-primary text-xs rounded-full"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>

                    {/* Price & CTA */}
                    <div className="mt-auto pt-4 border-t flex items-center justify-between">
                      <div>
                        <span className="text-sm text-foreground/60">Mulai dari</span>
                        <p className="text-xl font-bold text-primary">
                          {formatPrice(pkg.price)}
                          <span className="text-sm font-normal text-foreground/60">/pax</span>
                        </p>
                      </div>
                      <span className="flex items-center gap-1 text-primary font-semibold group-hover:gap-2 transition-all">
                        Detail
                        <ChevronRight size={18} />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <Button href="/paket" variant="primary" size="lg">
            Lihat Semua Paket
          </Button>
        </div>
      </div>
    </section>
  );
}
