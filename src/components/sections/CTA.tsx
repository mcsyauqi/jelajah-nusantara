"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { Phone, MessageCircle } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 font-heading"
          >
            Siap Menjelajahi Indonesia?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 mb-10"
          >
            Hubungi kami sekarang untuk konsultasi gratis dan dapatkan penawaran
            terbaik untuk perjalanan impian Anda!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Button
              href="https://wa.me/6281234567890"
              variant="secondary"
              size="lg"
              className="flex items-center gap-2"
            >
              <MessageCircle size={20} />
              Chat WhatsApp
            </Button>
            <Button
              href="tel:+6281234567890"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary flex items-center gap-2"
            >
              <Phone size={20} />
              Hubungi Kami
            </Button>
          </motion.div>

          {/* Quick Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 flex flex-wrap justify-center gap-6 text-white/80"
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-secondary rounded-full" />
              Konsultasi Gratis
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-secondary rounded-full" />
              Respon Cepat
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-secondary rounded-full" />
              Harga Terbaik
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
