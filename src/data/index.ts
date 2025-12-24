export interface Destination {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface Package {
  id: string;
  slug: string;
  name: string;
  destination: string;
  duration: string;
  price: number;
  image: string;
  description: string;
  highlights: string[];
  itinerary: {
    day: number;
    title: string;
    activities: string[];
  }[];
  includes: string[];
  excludes: string[];
  rating: number;
  reviews: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
  package: string;
}

export const destinations: Destination[] = [
  {
    id: "bali",
    name: "Bali",
    tagline: "The Island of Gods",
    description: "Pulau Dewata yang menawarkan keindahan alam, budaya yang kaya, dan pantai-pantai memukau.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    highlights: ["Tanah Lot", "Ubud", "Uluwatu", "Kuta Beach", "Tegallalang Rice Terrace"],
  },
  {
    id: "raja-ampat",
    name: "Raja Ampat",
    tagline: "Paradise on Earth",
    description: "Surga bawah laut dengan keanekaragaman hayati tertinggi di dunia.",
    image: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=800&q=80",
    highlights: ["Wayag Island", "Pianemo", "Misool", "Diving Spots", "Arborek Village"],
  },
  {
    id: "labuan-bajo",
    name: "Labuan Bajo",
    tagline: "Gateway to Komodo",
    description: "Pintu gerbang menuju Taman Nasional Komodo dengan panorama sunset terbaik.",
    image: "https://images.unsplash.com/photo-1571366343168-631c5bcca7a4?w=800&q=80",
    highlights: ["Komodo Island", "Pink Beach", "Padar Island", "Manta Point", "Kelor Island"],
  },
  {
    id: "bromo",
    name: "Bromo",
    tagline: "Majestic Sunrise",
    description: "Gunung berapi aktif dengan pemandangan sunrise yang legendaris.",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&q=80",
    highlights: ["Sunrise Point", "Kawah Bromo", "Savana Teletubbies", "Pasir Berbisik", "Bukit Kingkong"],
  },
  {
    id: "yogyakarta",
    name: "Yogyakarta",
    tagline: "The Heart of Java",
    description: "Kota budaya dengan warisan sejarah dan kuliner yang menggugah selera.",
    image: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&q=80",
    highlights: ["Borobudur", "Prambanan", "Keraton", "Malioboro", "Taman Sari"],
  },
  {
    id: "lombok",
    name: "Lombok",
    tagline: "Untouched Beauty",
    description: "Keindahan alam yang masih alami dengan pantai-pantai eksotis.",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80",
    highlights: ["Gili Islands", "Mount Rinjani", "Kuta Lombok", "Senggigi", "Tanjung Aan"],
  },
];

export const packages: Package[] = [
  {
    id: "1",
    slug: "bali-paradise-4d3n",
    name: "Bali Paradise 4D3N",
    destination: "Bali",
    duration: "4 Hari 3 Malam",
    price: 2500000,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    description: "Jelajahi keindahan Pulau Dewata dalam 4 hari penuh petualangan. Nikmati sunset di Tanah Lot, eksplorasi budaya Ubud, dan saksikan tari Kecak di Uluwatu.",
    highlights: ["Tanah Lot Temple", "Ubud Rice Terrace", "Uluwatu Sunset", "Kecak Dance"],
    itinerary: [
      {
        day: 1,
        title: "Arrival & South Bali",
        activities: ["Penjemputan di Bandara Ngurah Rai", "Check-in hotel", "Pantai Kuta", "Dinner di Jimbaran Bay"],
      },
      {
        day: 2,
        title: "Ubud Cultural Tour",
        activities: ["Tegallalang Rice Terrace", "Tirta Empul Temple", "Ubud Monkey Forest", "Ubud Art Market"],
      },
      {
        day: 3,
        title: "Tanah Lot & Uluwatu",
        activities: ["Tanah Lot Temple", "Lunch di local restaurant", "Uluwatu Temple", "Kecak Fire Dance"],
      },
      {
        day: 4,
        title: "Departure",
        activities: ["Breakfast", "Free time for shopping", "Transfer ke Bandara"],
      },
    ],
    includes: [
      "Hotel bintang 3/4 (3 malam)",
      "Transportasi AC private",
      "Makan sesuai program (3x breakfast, 2x lunch, 2x dinner)",
      "Guide lokal berpengalaman",
      "Tiket masuk wisata",
      "Air mineral selama tour",
    ],
    excludes: [
      "Tiket pesawat PP",
      "Pengeluaran pribadi",
      "Tips guide & driver",
      "Asuransi perjalanan",
    ],
    rating: 4.8,
    reviews: 245,
  },
  {
    id: "2",
    slug: "labuan-bajo-explorer-5d4n",
    name: "Labuan Bajo Explorer 5D4N",
    destination: "Labuan Bajo",
    duration: "5 Hari 4 Malam",
    price: 5500000,
    image: "https://images.unsplash.com/photo-1571366343168-631c5bcca7a4?w=800&q=80",
    description: "Petualangan lengkap ke Taman Nasional Komodo. Bertemu dengan komodo, snorkeling di Pink Beach, dan nikmati sunrise di Padar Island.",
    highlights: ["Komodo Island", "Pink Beach", "Padar Island", "Manta Point"],
    itinerary: [
      {
        day: 1,
        title: "Arrival Labuan Bajo",
        activities: ["Penjemputan di Bandara Komodo", "Check-in hotel", "Explore kota Labuan Bajo", "Sunset di Puncak Waringin"],
      },
      {
        day: 2,
        title: "Padar & Komodo Island",
        activities: ["Sunrise trekking Padar Island", "Snorkeling Pink Beach", "Trekking Komodo Island", "Bermalam di kapal"],
      },
      {
        day: 3,
        title: "Manta Point & Kanawa",
        activities: ["Snorkeling Manta Point", "Pulau Kanawa", "Snorkeling & berenang", "Kembali ke hotel"],
      },
      {
        day: 4,
        title: "Kelor Island & Rangko Cave",
        activities: ["Pulau Kelor", "Gua Rangko", "Free time", "Farewell dinner"],
      },
      {
        day: 5,
        title: "Departure",
        activities: ["Breakfast", "Transfer ke Bandara"],
      },
    ],
    includes: [
      "Hotel bintang 3/4 (4 malam)",
      "Speedboat tour",
      "Makan sesuai program",
      "Guide lokal",
      "Tiket masuk TN Komodo",
      "Alat snorkeling",
    ],
    excludes: [
      "Tiket pesawat PP",
      "Pengeluaran pribadi",
      "Tips guide & crew",
      "Asuransi perjalanan",
    ],
    rating: 4.9,
    reviews: 189,
  },
  {
    id: "3",
    slug: "bromo-sunrise-2d1n",
    name: "Bromo Sunrise 2D1N",
    destination: "Bromo",
    duration: "2 Hari 1 Malam",
    price: 1200000,
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&q=80",
    description: "Saksikan keajaiban sunrise Bromo yang legendaris. Jelajahi kawah, savana, dan nikmati pemandangan yang tak terlupakan.",
    highlights: ["Sunrise di Penanjakan", "Kawah Bromo", "Savana Teletubbies", "Pasir Berbisik"],
    itinerary: [
      {
        day: 1,
        title: "Surabaya - Bromo",
        activities: ["Penjemputan di Surabaya", "Perjalanan ke Bromo", "Check-in homestay", "Istirahat"],
      },
      {
        day: 2,
        title: "Sunrise Tour & Departure",
        activities: ["Sunrise di Penanjakan (03:00)", "Kawah Bromo dengan Jeep", "Savana & Pasir Berbisik", "Perjalanan kembali ke Surabaya"],
      },
    ],
    includes: [
      "Homestay (1 malam)",
      "Jeep 4x4",
      "Makan sesuai program",
      "Guide lokal",
      "Tiket masuk",
    ],
    excludes: [
      "Tiket pesawat PP",
      "Sewa kuda/motor",
      "Pengeluaran pribadi",
      "Tips guide & driver",
    ],
    rating: 4.7,
    reviews: 312,
  },
  {
    id: "4",
    slug: "raja-ampat-diving-6d5n",
    name: "Raja Ampat Diving 6D5N",
    destination: "Raja Ampat",
    duration: "6 Hari 5 Malam",
    price: 12000000,
    image: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=800&q=80",
    description: "Eksplorasi surga bawah laut Raja Ampat dengan 10 dive spots terbaik. Pengalaman diving tak terlupakan di perairan dengan biodiversity tertinggi dunia.",
    highlights: ["10 Premium Dive Spots", "Wayag Island", "Pianemo", "Misool"],
    itinerary: [
      {
        day: 1,
        title: "Arrival Sorong - Waisai",
        activities: ["Penjemputan di Sorong", "Ferry ke Waisai", "Check-in resort", "Briefing diving"],
      },
      {
        day: 2,
        title: "Diving Day 1",
        activities: ["2 morning dives", "Lunch di resort", "1 afternoon dive", "Night diving (optional)"],
      },
      {
        day: 3,
        title: "Diving Day 2 & Pianemo",
        activities: ["2 morning dives", "Trip ke Pianemo", "Sunset viewing", "Dinner di resort"],
      },
      {
        day: 4,
        title: "Diving Day 3",
        activities: ["3 dives di spot premium", "Snorkeling", "Free time", "BBQ dinner"],
      },
      {
        day: 5,
        title: "Wayag Island",
        activities: ["Full day trip ke Wayag", "Trekking ke viewpoint", "Snorkeling", "Kembali ke resort"],
      },
      {
        day: 6,
        title: "Departure",
        activities: ["Breakfast", "Ferry ke Sorong", "Transfer ke Bandara"],
      },
    ],
    includes: [
      "Resort (5 malam)",
      "10 dives dengan guide",
      "Full board meals",
      "Peralatan diving lengkap",
      "Speedboat tour",
      "Tiket masuk Raja Ampat",
    ],
    excludes: [
      "Tiket pesawat PP",
      "Sertifikasi diving",
      "Pengeluaran pribadi",
      "Tips guide & crew",
    ],
    rating: 5.0,
    reviews: 87,
  },
  {
    id: "5",
    slug: "yogya-heritage-3d2n",
    name: "Yogya Heritage 3D2N",
    destination: "Yogyakarta",
    duration: "3 Hari 2 Malam",
    price: 1500000,
    image: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&q=80",
    description: "Jelajahi warisan budaya Yogyakarta. Kunjungi Candi Borobudur & Prambanan, nikmati seni dan kuliner khas Jogja.",
    highlights: ["Candi Borobudur", "Candi Prambanan", "Keraton Yogyakarta", "Malioboro"],
    itinerary: [
      {
        day: 1,
        title: "Arrival & City Tour",
        activities: ["Penjemputan di Bandara/Stasiun", "Check-in hotel", "Keraton Yogyakarta", "Taman Sari", "Malioboro shopping"],
      },
      {
        day: 2,
        title: "Temple Tour",
        activities: ["Sunrise Borobudur", "Candi Mendut", "Lunch", "Candi Prambanan", "Ramayana Ballet (optional)"],
      },
      {
        day: 3,
        title: "Departure",
        activities: ["Breakfast", "Belanja oleh-oleh", "Transfer ke Bandara/Stasiun"],
      },
    ],
    includes: [
      "Hotel bintang 3/4 (2 malam)",
      "Transportasi AC",
      "Makan sesuai program",
      "Guide lokal",
      "Tiket masuk wisata",
    ],
    excludes: [
      "Tiket pesawat/kereta PP",
      "Tiket Ramayana Ballet",
      "Pengeluaran pribadi",
      "Tips guide & driver",
    ],
    rating: 4.8,
    reviews: 423,
  },
  {
    id: "6",
    slug: "lombok-complete-5d4n",
    name: "Lombok Complete 5D4N",
    destination: "Lombok",
    duration: "5 Hari 4 Malam",
    price: 4000000,
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80",
    description: "Eksplorasi lengkap Lombok dari Gili Islands hingga kaki Gunung Rinjani. Pantai eksotis, budaya Sasak, dan keindahan alam yang masih alami.",
    highlights: ["Gili Trawangan", "Gili Meno", "Pantai Kuta Lombok", "Desa Sasak"],
    itinerary: [
      {
        day: 1,
        title: "Arrival & South Lombok",
        activities: ["Penjemputan di Bandara", "Check-in hotel", "Pantai Tanjung Aan", "Pantai Kuta Lombok", "Sunset dinner"],
      },
      {
        day: 2,
        title: "Gili Islands Day 1",
        activities: ["Fast boat ke Gili Trawangan", "Snorkeling trip", "Explore Gili T", "Sunset swing"],
      },
      {
        day: 3,
        title: "Gili Islands Day 2",
        activities: ["Island hopping (Gili Meno & Air)", "Snorkeling dengan penyu", "Kembali ke Lombok", "Check-in hotel"],
      },
      {
        day: 4,
        title: "North & Central Lombok",
        activities: ["Air Terjun Sendang Gile", "Desa Sasak Ende", "Senggigi Beach", "Farewell dinner"],
      },
      {
        day: 5,
        title: "Departure",
        activities: ["Breakfast", "Free time", "Transfer ke Bandara"],
      },
    ],
    includes: [
      "Hotel bintang 3/4 (4 malam)",
      "Fast boat ke Gili",
      "Transportasi AC",
      "Makan sesuai program",
      "Guide lokal",
      "Alat snorkeling",
    ],
    excludes: [
      "Tiket pesawat PP",
      "Pengeluaran pribadi",
      "Tips guide & driver",
      "Asuransi perjalanan",
    ],
    rating: 4.7,
    reviews: 178,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Bapak Hendra Wijaya",
    role: "Keluarga Bapak Hendra",
    content: "Trip ke Labuan Bajo luar biasa! Guide-nya sangat knowledgeable, itinerary-nya perfect. Anak-anak senang sekali lihat komodo langsung. Pasti akan pakai Jelajah Nusantara lagi!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    package: "Labuan Bajo Explorer 5D4N",
  },
  {
    id: "2",
    name: "Ibu Sarah",
    role: "Rombongan Kantor PT ABC",
    content: "Sudah 3x pakai Jelajah Nusantara untuk outing kantor. Selalu puas dengan pelayanannya! Tim sangat profesional dan responsif. Highly recommended!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    package: "Bali Paradise 4D3N",
  },
  {
    id: "3",
    name: "Bapak Andi Pratama",
    role: "Solo Traveler",
    content: "Raja Ampat diving trip-nya amazing! Dive spots-nya premium, resort-nya nyaman, dan guide-nya berpengalaman. Worth every penny!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    package: "Raja Ampat Diving 6D5N",
  },
  {
    id: "4",
    name: "Ibu Dewi Lestari",
    role: "Honeymoon Trip",
    content: "Honeymoon di Lombok sangat berkesan. Semua sudah diatur dengan baik, tinggal enjoy aja. Terima kasih Jelajah Nusantara!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    package: "Lombok Complete 5D4N",
  },
];

export const features = [
  {
    id: "1",
    title: "Local Expert Guide",
    description: "Guide lokal berpengalaman yang mengenal setiap sudut destinasi dengan cerita dan pengetahuan mendalam.",
    icon: "Users",
  },
  {
    id: "2",
    title: "Best Price Guarantee",
    description: "Harga terbaik dijamin. Jika menemukan harga lebih murah, kami akan match it!",
    icon: "BadgeCheck",
  },
  {
    id: "3",
    title: "Flexible Booking",
    description: "Reschedule mudah tanpa biaya tambahan hingga 7 hari sebelum keberangkatan.",
    icon: "Calendar",
  },
  {
    id: "4",
    title: "24/7 Support",
    description: "Tim support siap membantu selama perjalanan Anda, kapanpun dibutuhkan.",
    icon: "Headphones",
  },
];

export const stats = [
  { label: "Destinasi", value: "150+" },
  { label: "Traveler Puas", value: "10.000+" },
  { label: "Tahun Pengalaman", value: "10" },
  { label: "Rating Google", value: "4.9" },
];
