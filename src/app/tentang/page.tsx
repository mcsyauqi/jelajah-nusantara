"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Users,
  Award,
  Heart,
  Target,
  Eye,
  CheckCircle,
} from "lucide-react";
import { stats } from "@/data";
import Button from "@/components/ui/Button";

const team = [
  {
    name: "Budi Santoso",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80",
    desc: "20+ tahun pengalaman di industri pariwisata Indonesia",
  },
  {
    name: "Dewi Kusuma",
    role: "Head of Operations",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",
    desc: "Ahli dalam manajemen perjalanan dan customer experience",
  },
  {
    name: "Andi Pratama",
    role: "Head of Tour Guide",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
    desc: "Memimpin tim 50+ guide profesional di seluruh Indonesia",
  },
  {
    name: "Sarah Wijaya",
    role: "Marketing Manager",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80",
    desc: "Spesialis digital marketing dan brand development",
  },
];

const milestones = [
  { year: "2015", event: "Jelajah Nusantara didirikan di Jakarta" },
  { year: "2017", event: "Membuka cabang pertama di Bali" },
  { year: "2019", event: "Melayani 5.000+ traveler per tahun" },
  { year: "2021", event: "Ekspansi ke Raja Ampat dan Labuan Bajo" },
  { year: "2023", event: "Menjadi top 10 travel agent Indonesia" },
  { year: "2024", event: "10.000+ traveler puas dengan layanan kami" },
];

export default function TentangPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading"
          >
            Tentang Kami
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Lebih dari 10 tahun menghadirkan pengalaman perjalanan tak terlupakan di Nusantara
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                Cerita Kami
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-heading">
                Dari Passion Menjadi Misi
              </h2>
              <div className="space-y-4 text-foreground/70">
                <p>
                  Jelajah Nusantara didirikan pada tahun 2015 dengan satu misi sederhana:
                  membantu wisatawan Indonesia dan mancanegara menemukan keajaiban yang
                  tersembunyi di kepulauan Indonesia.
                </p>
                <p>
                  Bermula dari passion mendalam terhadap keindahan alam dan kekayaan budaya
                  Indonesia, kami membangun tim yang terdiri dari local experts yang tidak
                  hanya mengenal destinasi, tetapi juga mencintai setiap sudut Nusantara.
                </p>
                <p>
                  Kini, dengan pengalaman lebih dari 10 tahun dan ribuan traveler yang puas,
                  kami terus berkomitmen memberikan pengalaman perjalanan terbaik dengan
                  pelayanan personal dan profesional.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div
                  className="h-64 rounded-2xl bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=600&q=80')",
                  }}
                />
                <div
                  className="h-64 rounded-2xl bg-cover bg-center mt-8"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80')",
                  }}
                />
                <div
                  className="h-64 rounded-2xl bg-cover bg-center -mt-8"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=600&q=80')",
                  }}
                />
                <div
                  className="h-64 rounded-2xl bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=600&q=80')",
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-primary rounded-2xl p-8 text-white"
            >
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Eye size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-heading">Visi</h3>
              <p className="text-white/80 leading-relaxed">
                Menjadi travel agent terdepan di Indonesia yang menghadirkan pengalaman
                perjalanan autentik dan berkelanjutan, memperkenalkan keajaiban Nusantara
                ke seluruh dunia.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-secondary rounded-2xl p-8 text-white"
            >
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-heading">Misi</h3>
              <ul className="space-y-3 text-white/80">
                <li className="flex items-start gap-2">
                  <CheckCircle size={18} className="mt-1 flex-shrink-0" />
                  Memberikan pengalaman perjalanan berkualitas tinggi
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={18} className="mt-1 flex-shrink-0" />
                  Mendukung pariwisata berkelanjutan dan komunitas lokal
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={18} className="mt-1 flex-shrink-0" />
                  Menjadi jembatan budaya antara traveler dan destinasi
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-white/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4"
            >
              Tim Kami
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-heading"
            >
              Bertemu dengan Para Ahli
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-foreground/70 max-w-2xl mx-auto"
            >
              Tim profesional yang berdedikasi untuk perjalanan Anda
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div
                  className="h-64 bg-cover bg-center"
                  style={{ backgroundImage: `url('${member.image}')` }}
                />
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-foreground font-heading">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-foreground/60">{member.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-heading"
            >
              Perjalanan Kami
            </motion.h2>
          </div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex-shrink-0 w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {milestone.year}
                </div>
                <div className="flex-grow bg-background rounded-xl p-6">
                  <p className="text-foreground/80">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-heading"
            >
              Nilai-Nilai Kami
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Passion",
                desc: "Kami mencintai apa yang kami lakukan dan itu tercermin dalam setiap perjalanan yang kami rancang.",
              },
              {
                icon: Users,
                title: "People First",
                desc: "Kepuasan dan keamanan traveler adalah prioritas utama dalam setiap keputusan kami.",
              },
              {
                icon: Award,
                title: "Excellence",
                desc: "Kami terus meningkatkan standar layanan untuk memberikan pengalaman terbaik.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 text-center shadow-lg"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4 font-heading">
                  {value.title}
                </h3>
                <p className="text-foreground/70">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4 font-heading">
            Siap Menjelajah Bersama Kami?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Hubungi kami untuk merencanakan perjalanan impian Anda
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button href="/paket" variant="secondary" size="lg">
              Lihat Paket
            </Button>
            <Button
              href="/kontak"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              Hubungi Kami
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
