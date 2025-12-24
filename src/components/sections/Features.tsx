"use client";

import { motion } from "framer-motion";
import { Users, BadgeCheck, Calendar, Headphones } from "lucide-react";
import { features } from "@/data";

const iconMap: { [key: string]: React.ComponentType<{ size?: number; className?: string }> } = {
  Users,
  BadgeCheck,
  Calendar,
  Headphones,
};

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4"
          >
            Mengapa Kami?
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-heading"
          >
            Keunggulan Jelajah Nusantara
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/70 max-w-2xl mx-auto"
          >
            Pengalaman perjalanan terbaik dengan layanan profesional dan personal
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group text-center p-8 rounded-2xl bg-background hover:bg-primary transition-all duration-300 hover:shadow-xl"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 group-hover:bg-white/20 rounded-2xl flex items-center justify-center transition-colors">
                  {Icon && (
                    <Icon
                      size={32}
                      className="text-primary group-hover:text-white transition-colors"
                    />
                  )}
                </div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-white mb-4 font-heading transition-colors">
                  {feature.title}
                </h3>
                <p className="text-foreground/70 group-hover:text-white/80 transition-colors">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Include/Exclude Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-8 md:p-12 text-white"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 font-heading flex items-center gap-2">
                <BadgeCheck className="text-secondary" size={24} />
                Sudah Termasuk
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-secondary rounded-full" />
                  Transportasi AC selama tour
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-secondary rounded-full" />
                  Hotel sesuai paket
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-secondary rounded-full" />
                  Makan sesuai program
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-secondary rounded-full" />
                  Guide lokal berpengalaman
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-secondary rounded-full" />
                  Tiket masuk wisata
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 font-heading flex items-center gap-2">
                <span className="w-6 h-6 rounded-full border-2 border-white/50 flex items-center justify-center text-sm">✕</span>
                Tidak Termasuk
              </h3>
              <ul className="space-y-2 text-white/80">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-white/50 rounded-full" />
                  Tiket pesawat PP
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-white/50 rounded-full" />
                  Pengeluaran pribadi
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-white/50 rounded-full" />
                  Tips guide & driver
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-white/50 rounded-full" />
                  Asuransi perjalanan (opsional)
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
