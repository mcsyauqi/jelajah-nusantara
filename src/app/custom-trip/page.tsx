"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Calendar,
  Users,
  MessageCircle,
  Send,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { destinations } from "@/data";

export default function CustomTripPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    departureDate: "",
    duration: "",
    travelers: "",
    budget: "",
    accommodation: "",
    activities: [] as string[],
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API
    console.log(formData);
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleActivity = (activity: string) => {
    setFormData((prev) => ({
      ...prev,
      activities: prev.activities.includes(activity)
        ? prev.activities.filter((a) => a !== activity)
        : [...prev.activities, activity],
    }));
  };

  const activities = [
    "Snorkeling",
    "Diving",
    "Trekking",
    "City Tour",
    "Culinary Tour",
    "Photography",
    "Cultural Experience",
    "Adventure",
    "Relaxation",
    "Wildlife",
  ];

  if (isSubmitted) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-green-500" size={40} />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4 font-heading">
            Terima Kasih!
          </h1>
          <p className="text-foreground/70 mb-8">
            Permintaan custom trip Anda telah kami terima. Tim kami akan menghubungi Anda
            dalam waktu 1x24 jam untuk mendiskusikan detail perjalanan.
          </p>
          <Button href="/" variant="primary">
            Kembali ke Beranda
          </Button>
        </motion.div>
      </section>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-white rounded-full text-sm font-semibold mb-6"
          >
            <Sparkles size={16} />
            Rancang Perjalanan Impian Anda
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading"
          >
            Custom Trip
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Ceritakan perjalanan impian Anda, kami yang wujudkan
          </motion.p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-lg"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Info */}
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-6 font-heading flex items-center gap-2">
                    <Users className="text-primary" size={24} />
                    Informasi Pribadi
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Nama Anda"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-foreground mb-2">
                        No. WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="08xxxxxxxxxx"
                      />
                    </div>
                  </div>
                </div>

                {/* Trip Details */}
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-6 font-heading flex items-center gap-2">
                    <MapPin className="text-primary" size={24} />
                    Detail Perjalanan
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Destinasi *
                      </label>
                      <select
                        name="destination"
                        required
                        value={formData.destination}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                      >
                        <option value="">Pilih Destinasi</option>
                        {destinations.map((dest) => (
                          <option key={dest.id} value={dest.name}>
                            {dest.name}
                          </option>
                        ))}
                        <option value="other">Lainnya</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Tanggal Keberangkatan *
                      </label>
                      <input
                        type="date"
                        name="departureDate"
                        required
                        value={formData.departureDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Durasi *
                      </label>
                      <select
                        name="duration"
                        required
                        value={formData.duration}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                      >
                        <option value="">Pilih Durasi</option>
                        <option value="2D1N">2 Hari 1 Malam</option>
                        <option value="3D2N">3 Hari 2 Malam</option>
                        <option value="4D3N">4 Hari 3 Malam</option>
                        <option value="5D4N">5 Hari 4 Malam</option>
                        <option value="6D5N">6 Hari 5 Malam</option>
                        <option value="7D6N+">7 Hari atau lebih</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Jumlah Peserta *
                      </label>
                      <select
                        name="travelers"
                        required
                        value={formData.travelers}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                      >
                        <option value="">Pilih Jumlah</option>
                        <option value="1">1 orang</option>
                        <option value="2">2 orang</option>
                        <option value="3-5">3-5 orang</option>
                        <option value="6-10">6-10 orang</option>
                        <option value="10+">10+ orang</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Budget per Orang
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                      >
                        <option value="">Pilih Budget</option>
                        <option value="1-3jt">Rp 1-3 juta</option>
                        <option value="3-5jt">Rp 3-5 juta</option>
                        <option value="5-10jt">Rp 5-10 juta</option>
                        <option value="10jt+">Di atas Rp 10 juta</option>
                        <option value="flexible">Fleksibel</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Tipe Akomodasi
                      </label>
                      <select
                        name="accommodation"
                        value={formData.accommodation}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                      >
                        <option value="">Pilih Akomodasi</option>
                        <option value="budget">Budget (Hostel/Homestay)</option>
                        <option value="standard">Standard (Hotel Bintang 2-3)</option>
                        <option value="premium">Premium (Hotel Bintang 4-5)</option>
                        <option value="luxury">Luxury (Resort/Villa)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Activities */}
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-6 font-heading flex items-center gap-2">
                    <Calendar className="text-primary" size={24} />
                    Aktivitas yang Diinginkan
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {activities.map((activity) => (
                      <button
                        key={activity}
                        type="button"
                        onClick={() => toggleActivity(activity)}
                        className={`px-4 py-2 rounded-full border transition-colors ${
                          formData.activities.includes(activity)
                            ? "bg-primary text-white border-primary"
                            : "bg-white text-foreground border-gray-200 hover:border-primary"
                        }`}
                      >
                        {activity}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-6 font-heading flex items-center gap-2">
                    <MessageCircle className="text-primary" size={24} />
                    Pesan Tambahan
                  </h2>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Ceritakan lebih detail tentang perjalanan impian Anda, preferensi khusus, atau pertanyaan lainnya..."
                  />
                </div>

                {/* Submit */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button type="submit" variant="primary" size="lg" className="flex-1">
                    <Send size={20} className="mr-2" />
                    Kirim Permintaan
                  </Button>
                  <Button
                    href="https://wa.me/6281234567890?text=Halo, saya ingin konsultasi custom trip"
                    variant="secondary"
                    size="lg"
                    className="flex-1"
                  >
                    <MessageCircle size={20} className="mr-2" />
                    Chat WhatsApp
                  </Button>
                </div>
              </form>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-12 grid md:grid-cols-3 gap-6"
            >
              {[
                {
                  title: "100% Personalized",
                  desc: "Itinerary disesuaikan dengan preferensi dan budget Anda",
                },
                {
                  title: "Expert Consultation",
                  desc: "Tim travel consultant berpengalaman siap membantu",
                },
                {
                  title: "Best Price",
                  desc: "Harga kompetitif dengan kualitas layanan terbaik",
                },
              ].map((benefit, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-6 text-center shadow-sm"
                >
                  <CheckCircle className="text-primary mx-auto mb-4" size={32} />
                  <h3 className="font-bold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-foreground/60">{benefit.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
