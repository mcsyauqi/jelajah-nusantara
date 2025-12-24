"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, Star, Users, ChevronRight, Search, Filter } from "lucide-react";
import { packages, destinations } from "@/data";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function PaketPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDestination, setSelectedDestination] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  const filteredPackages = packages.filter((pkg) => {
    const matchesSearch = pkg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDestination = selectedDestination === "all" || pkg.destination.toLowerCase() === selectedDestination;

    let matchesPrice = true;
    if (priceRange === "budget") matchesPrice = pkg.price < 2000000;
    else if (priceRange === "mid") matchesPrice = pkg.price >= 2000000 && pkg.price < 5000000;
    else if (priceRange === "premium") matchesPrice = pkg.price >= 5000000;

    return matchesSearch && matchesDestination && matchesPrice;
  });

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
            Paket Wisata
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Pilih paket wisata terbaik untuk pengalaman tak terlupakan
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b sticky top-20 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" size={20} />
              <input
                type="text"
                placeholder="Cari paket wisata..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Destination Filter */}
            <select
              value={selectedDestination}
              onChange={(e) => setSelectedDestination(e.target.value)}
              className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
            >
              <option value="all">Semua Destinasi</option>
              {destinations.map((dest) => (
                <option key={dest.id} value={dest.name.toLowerCase()}>
                  {dest.name}
                </option>
              ))}
            </select>

            {/* Price Filter */}
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
            >
              <option value="all">Semua Harga</option>
              <option value="budget">Budget (&lt; Rp 2 juta)</option>
              <option value="mid">Mid Range (Rp 2-5 juta)</option>
              <option value="premium">Premium (&gt; Rp 5 juta)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-6 text-foreground/60">
            Menampilkan {filteredPackages.length} paket wisata
          </div>

          {filteredPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPackages.map((pkg, index) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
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
                          <span className="text-xs text-foreground/60">({pkg.reviews})</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex-grow flex flex-col">
                        <h3 className="text-xl font-bold text-foreground mb-2 font-heading group-hover:text-primary transition-colors">
                          {pkg.name}
                        </h3>

                        <p className="text-sm text-foreground/60 mb-4 line-clamp-2">
                          {pkg.description}
                        </p>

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
          ) : (
            <div className="text-center py-16">
              <Filter size={48} className="mx-auto text-foreground/20 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Tidak ada paket yang ditemukan
              </h3>
              <p className="text-foreground/60 mb-6">
                Coba ubah filter pencarian Anda atau hubungi kami untuk custom trip
              </p>
              <Button href="/custom-trip" variant="primary">
                Custom Trip
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4 font-heading">
            Ingin Paket yang Lebih Personal?
          </h2>
          <p className="text-foreground/70 mb-8 max-w-2xl mx-auto">
            Kami dapat menyesuaikan itinerary, durasi, dan budget sesuai kebutuhan Anda
          </p>
          <Button href="/custom-trip" variant="secondary" size="lg">
            Buat Custom Trip
          </Button>
        </div>
      </section>
    </>
  );
}
