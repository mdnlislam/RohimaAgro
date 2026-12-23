// ফার্মের সব তথ্য এখানে — নাম, ফোন, ঠিকানা, পণ্য, দাম, ব্লগ বদলাতে শুধু এই ফাইলটা এডিট করুন।
// ছবি বদলাতে: public/images/ ফোল্ডারে নিজের ছবি রেখে নিচের `images` এ পাথ বদলে দিন।

export const FARM_NAME = "রহিমা এগ্রো";
export const FARM_TAGLINE =
  "তাজা কোয়েলের ডিম ও সুস্থ কোয়েল — সরাসরি খামার থেকে";

export const site = {
  name: FARM_NAME,
  tagline: FARM_TAGLINE,
  // TODO: আসল ডোমেইন, নম্বর ও ঠিকানা বসান
  url: "https://rohimaagro.com",
  phone: "01736126730",
  whatsapp: "8801XXXXXXXXX", // দেশের কোড সহ, + ছাড়া
  chatBotId: "6b2a751c525db92efcb73062", // ChatNinjas মেসেজিং বট আইডি
  email: "nurulisla@gmail.com",
  facebook: "https://www.facebook.com/share/r/1HPadP3ALx/",
  address: "গ্রাম: গোঁহাত্রা, উপজেলা: গোপালপুর, জেলা: টাঙ্গাইল, বাংলাদেশ",
  // গুগল ম্যাপে খামারের লোকেশন সার্চ করে এখানে লিখুন (ম্যাপ এটা দিয়ে দেখাবে)
  mapQuery: "Bangladesh",
  hours: "প্রতিদিন সকাল ৮টা – রাত ৮টা",
  founded: "২০২২",
  year: "২০২৬",
};

export const nav = [
  { href: "/", label: "হোম" },
  { href: "/products", label: "পণ্য" },
  { href: "/about", label: "আমাদের সম্পর্কে" },
  { href: "/gallery", label: "গ্যালারি" },
  { href: "/blog", label: "পরামর্শ" },
  { href: "/contact", label: "যোগাযোগ" },
];

export const callLink = `tel:${site.phone}`;
export function waLink(
  message = `আসসালামু আলাইকুম, ${FARM_NAME} থেকে অর্ডার করতে চাই।`,
) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function toBn(n: number) {
  return n.toLocaleString("bn-BD");
}

/* ---------------- ছবি ---------------- */
// সব ছবি Wikimedia Commons থেকে নেওয়া আসল ফটো (ফ্রি লাইসেন্স)। লাইসেন্স অনুযায়ী /photo-credits পেজে কৃতজ্ঞতা দেওয়া আছে।
// নিজের খামারের ছবি বসালে এখানে পাথ বদলে দিন এবং credit ফিল্ড মুছে দিন।
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit?: { author: string; license: string; source: string };
};

const wm = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const images = {
  hero: {
    src: "/images/hero-quail.jpg",
    width: 1400,
    height: 1114,
    alt: "হাতে ধরা একটি সুস্থ কোয়েল পাখি",
    credit: {
      author: "Thennicke",
      license: "CC BY-SA 4.0",
      source: wm("Quail_in_hands,_Canberra_ACT.jpg"),
    },
  },
  layingQuail: {
    src: "/images/laying-quail.jpg",
    width: 1400,
    height: 1729,
    alt: "ডিম পাড়া জাপানি কোয়েল",
    credit: {
      author: "Ingrid Taylar",
      license: "CC BY 2.0",
      source: wm("Japanese_Quail.jpg"),
    },
  },
  farmFeeding: {
    src: "/images/farm-feeding.jpg",
    width: 1400,
    height: 787,
    alt: "খাঁচায় খাবার খাচ্ছে কোয়েল",
    credit: {
      author: "Kirill Tsukanov",
      license: "CC0",
      source: wm("Coturnix_japonica,_MSU_Faculty_of_Biology,_1.JPG"),
    },
  },
  farmCage: {
    src: "/images/farm-cage.jpg",
    width: 1400,
    height: 933,
    alt: "খামারের খাঁচায় কোয়েলের দল",
    credit: {
      author: "Homoatrox",
      license: "CC BY-SA 3.0",
      source: wm("Japanese_quail_(Belagro-2021)_1.jpg"),
    },
  },
  chicksDayOld: {
    src: "/images/chicks-dayold.jpg",
    width: 1400,
    height: 1064,
    alt: "১ দিন বয়সী কোয়েলের বাচ্চা",
    credit: {
      author: "Izvora",
      license: "Public domain",
      source: wm("Coturnix_j_j.jpg"),
    },
  },
  chicks1Week: {
    src: "/images/chicks-1week.jpg",
    width: 1400,
    height: 1050,
    alt: "১ সপ্তাহ বয়সী কোয়েলের বাচ্চা",
    credit: {
      author: "BrokenSphere",
      license: "CC BY-SA 3.0",
      source: wm("1_week_old_Japanese_quail_chicks_01.JPG"),
    },
  },
  chicks2Week: {
    src: "/images/chicks-2week.jpg",
    width: 1400,
    height: 1050,
    alt: "২ সপ্তাহ বয়সী কোয়েলের বাচ্চা",
    credit: {
      author: "BrokenSphere",
      license: "CC BY-SA 3.0",
      source: wm("2_week_old_Japanese_quail_chicks_1.JPG"),
    },
  },
  chickDay1: {
    src: "/images/chick-day1.jpg",
    width: 1279,
    height: 1653,
    alt: "সদ্য ফোটা কোয়েলের ছানা",
    credit: {
      author: "メルビル",
      license: "CC BY-SA 4.0",
      source: wm("Coturnix_japonica_day_01.jpg"),
    },
  },
  chicksDay7: {
    src: "/images/chicks-day7.jpg",
    width: 1400,
    height: 1400,
    alt: "৭ দিন বয়সী কোয়েলের ছানা",
    credit: {
      author: "メルビル",
      license: "CC BY-SA 4.0",
      source: wm("Coturnix_japonica_day_07.jpg"),
    },
  },
  eggsCarton: {
    src: "/images/eggs-carton.jpg",
    width: 1400,
    height: 1090,
    alt: "কার্টনে সাজানো তাজা কোয়েলের ডিম",
    credit: {
      author: "Ermell",
      license: "CC BY-SA 4.0",
      source: wm("Wachteleier_im_Karton-20231205-RM-151854.jpg"),
    },
  },
  eggsHeap: {
    src: "/images/eggs-heap.jpg",
    width: 1280,
    height: 2276,
    alt: "স্তূপ করা কোয়েলের ডিম",
    credit: {
      author: "Mashkawat.ahsan",
      license: "CC BY-SA 4.0",
      source: wm("Quail_Eggs.jpg"),
    },
  },
  eggInHand: {
    src: "/images/egg-in-hand.jpg",
    width: 1400,
    height: 895,
    alt: "হাতের তালুতে একটি কোয়েলের ডিম",
    credit: {
      author: "ProjectManhattan",
      license: "CC BY-SA 3.0",
      source: wm("Quail_egg_in_hand.jpg"),
    },
  },
  eggsBowl: {
    src: "/images/eggs-bowl.jpg",
    width: 1400,
    height: 1400,
    alt: "বাটিতে কোয়েলের ডিম",
    credit: {
      author: "Fumikas Sagisavas",
      license: "CC0",
      source: wm("Quail_eggs_(1).jpg"),
    },
  },
  eggsBoiled: {
    src: "/images/eggs-boiled.jpg",
    width: 1400,
    height: 1400,
    alt: "সেদ্ধ কোয়েলের ডিম",
    credit: {
      author: "Fumikas Sagisavas",
      license: "CC0",
      source: wm("Hard-boiled_quail_eggs.jpg"),
    },
  },
  eggsPeeled: {
    src: "/images/eggs-peeled.jpg",
    width: 1400,
    height: 1050,
    alt: "খোসা ছাড়ানো কোয়েলের ডিম",
    credit: {
      author: "BrokenSphere",
      license: "CC BY-SA 3.0",
      source: wm("Peeled_Japanese_quail_eggs.JPG"),
    },
  },
  eggsFry: {
    src: "/images/eggs-fry-bd.jpg",
    width: 1400,
    height: 1864,
    alt: "কোয়েলের ডিম ভাজা — সান্তাহার রেলস্টেশন, বাংলাদেশ",
    credit: {
      author: "Sm faysal",
      license: "CC BY-SA 4.0",
      source: wm("Quail_eggs_fry_from_Santahar_railway_station_Bangladesh.jpg"),
    },
  },
  eggsBreakfast: {
    src: "/images/eggs-breakfast.jpg",
    width: 1400,
    height: 930,
    alt: "নাস্তায় কোয়েলের ডিম",
    credit: {
      author: "Vyacheslav Argenberg",
      license: "CC BY 4.0",
      source: wm(
        "Breakfast_with_peas_and_quail_eggs,_Rostov-on-Don,_Russia.jpg",
      ),
    },
  },
  quailRoast: {
    src: "/images/quail-roast.jpg",
    width: 1400,
    height: 892,
    alt: "কোয়েলের মাংসের রোস্ট",
    credit: {
      author: "Banurekha68",
      license: "CC BY-SA 4.0",
      source: wm("Quail_Roast.jpg"),
    },
  },
} satisfies Record<string, Photo>;

/* ---------------- পরিসংখ্যান ---------------- */
export const stats = [
  { value: "৫০০০+", label: "কোয়েল পাখি" },
  { value: "৩০০০+", label: "প্রতিদিন ডিম" },
  { value: "১০০%", label: "প্রাকৃতিক খাবার" },
  { value: "৫০০+", label: "সন্তুষ্ট ক্রেতা" },
];

/* ---------------- পণ্য ---------------- */
// দাম নমুনা হিসেবে দেওয়া — নিজের দাম বসিয়ে নিন
export type Product = {
  slug: string;
  title: string;
  short: string;
  price: string;
  unit: string;
  image: Photo;
  gallery: Photo[];
  description: string[];
  highlights: string[];
  packs: { label: string; price: string }[];
};

export const products: Product[] = [
  {
    slug: "quail-eggs",
    title: "কোয়েলের ডিম",
    short: "প্রতিদিন সংগ্রহ করা তাজা ডিম। প্রোটিন ও ভিটামিনে ভরপুর।",
    price: "৳ ৪০",
    unit: "ডজন",
    image: images.eggsCarton,
    gallery: [
      images.eggsCarton,
      images.eggsHeap,
      images.eggInHand,
      images.eggsBowl,
    ],
    description: [
      "আমাদের খামারের ডিম প্রতিদিন সকালে সংগ্রহ করে পরিষ্কার ও বাছাই করা হয়। ফাটা বা নষ্ট ডিম কখনোই প্যাকেটে যায় না।",
      "ছোট আকারের হলেও কোয়েলের ডিমে প্রোটিন, আয়রন, ভিটামিন বি-১২ ও সেলেনিয়াম থাকে। শিশুদের টিফিন, নাস্তা বা সালাদে চমৎকার।",
    ],
    highlights: [
      "প্রতিদিনের তাজা ডিম",
      "হাতে বাছাই করা",
      "নিরাপদ প্যাকেজিং",
      "খুচরা ও পাইকারি",
    ],
    packs: [
      { label: "১ ডজন (১২টি)", price: "৳ ৪০" },
      { label: "৫ ডজন (৬০টি)", price: "৳ ১৯০" },
      { label: "১০০টি (পাইকারি)", price: "৳ ৩০০" },
    ],
  },
  {
    slug: "quail-chicks",
    title: "কোয়েলের বাচ্চা",
    short: "১ দিন থেকে ২১ দিন বয়সী টিকা দেওয়া সুস্থ বাচ্চা।",
    price: "৳ ১২",
    unit: "পিস থেকে",
    image: images.chicks1Week,
    gallery: [
      images.chicks1Week,
      images.chicksDayOld,
      images.chicks2Week,
      images.chicksDay7,
    ],
    description: [
      "নিজস্ব ইনকিউবেটরে ফোটানো উন্নত জাতের জাপানি কোয়েলের বাচ্চা। ব্রুডিং করে সুস্থ ও সক্রিয় বাচ্চা বাছাই করে দেওয়া হয়।",
      "নতুন খামারিদের জন্য বাচ্চার সাথে খাবার, তাপমাত্রা ও টিকার তালিকা নিয়ে ফ্রি পরামর্শ দেওয়া হয়।",
    ],
    highlights: [
      "উন্নত জাতের বাচ্চা",
      "বয়স অনুযায়ী টিকা",
      "ফ্রি পরামর্শ",
      "নিরাপদ পরিবহন বক্স",
    ],
    packs: [
      { label: "১ দিন বয়সী", price: "৳ ১২ / পিস" },
      { label: "৭ দিন বয়সী", price: "৳ ১৮ / পিস" },
      { label: "২১ দিন বয়সী", price: "৳ ৩০ / পিস" },
    ],
  },
  {
    slug: "laying-quail",
    title: "ডিম পাড়া কোয়েল",
    short: "নতুন খামারিদের জন্য ডিম পাড়ার উপযোগী সুস্থ মা পাখি।",
    price: "৳ ৬০",
    unit: "পিস",
    image: images.layingQuail,
    gallery: [images.layingQuail, images.farmCage, images.hero],
    description: [
      "৬–৭ সপ্তাহ বয়সে কোয়েল ডিম পাড়া শুরু করে। আমরা ডিম পাড়া শুরু করা বা শুরু করার উপযোগী সুস্থ মা পাখি সরবরাহ করি।",
      "একটি ভালো কোয়েল বছরে প্রায় ২৫০–৩০০টি ডিম দিতে পারে, তাই অল্প পুঁজিতে দ্রুত আয় শুরু করা যায়।",
    ],
    highlights: [
      "ডিম পাড়ার উপযোগী বয়স",
      "সম্পূর্ণ টিকা দেওয়া",
      "পুরুষ-স্ত্রী সঠিক অনুপাতে",
      "খাঁচা সেটআপে সাহায্য",
    ],
    packs: [
      { label: "১টি মা পাখি", price: "৳ ৬০" },
      { label: "১০টির সেট", price: "৳ ৫৫০" },
      { label: "৫০+ (পাইকারি)", price: "কল করুন" },
    ],
  },
  {
    slug: "meat-quail",
    title: "মাংসের কোয়েল",
    short: "নরম ও সুস্বাদু মাংস — জীবিত অথবা ড্রেসিং করা।",
    price: "৳ ৫৫",
    unit: "পিস",
    image: images.quailRoast,
    gallery: [images.quailRoast, images.farmFeeding],
    description: [
      "প্রাকৃতিক খাবারে বড় করা কোয়েলের মাংস নরম, কম চর্বিযুক্ত ও সুস্বাদু। রোস্ট, ভুনা বা ঝাল ফ্রাই — সব রান্নায় দারুণ।",
      "চাইলে জীবিত পাখি নিতে পারেন, অথবা আমরা পরিষ্কার করে ড্রেসিং করে দেব।",
    ],
    highlights: [
      "কম চর্বি, বেশি প্রোটিন",
      "জীবিত বা ড্রেসিং করা",
      "অনুষ্ঠানের জন্য বাল্ক অর্ডার",
      "হোম ডেলিভারি",
    ],
    packs: [
      { label: "জীবিত (১টি)", price: "৳ ৫৫" },
      { label: "ড্রেসিং করা (১টি)", price: "৳ ৬৫" },
      { label: "১০টির প্যাক (ড্রেসিং)", price: "৳ ৬০০" },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/* ---------------- কেন আমরা ---------------- */
export const features = [
  {
    icon: "🌿",
    title: "প্রাকৃতিক খাবার",
    desc: "কোনো ক্ষতিকর হরমোন বা অ্যান্টিবায়োটিক নয়।",
  },
  {
    icon: "💉",
    title: "নিয়মিত টিকা",
    desc: "অভিজ্ঞ ভেটেরিনারি ডাক্তারের তত্ত্বাবধানে।",
  },
  {
    icon: "🧼",
    title: "পরিচ্ছন্ন খামার",
    desc: "স্বাস্থ্যসম্মত ও বায়ু চলাচলযুক্ত শেড।",
  },
  {
    icon: "🚚",
    title: "হোম ডেলিভারি",
    desc: "আশেপাশের এলাকায় দ্রুত ডেলিভারি।",
  },
];

export const steps = [
  {
    title: "কল বা মেসেজ করুন",
    desc: "ফোন বা হোয়াটসঅ্যাপে আপনার চাহিদা জানান।",
  },
  { title: "অর্ডার কনফার্ম", desc: "পরিমাণ, দাম ও ডেলিভারির সময় ঠিক করুন।" },
  { title: "ডেলিভারি নিন", desc: "তাজা পণ্য পৌঁছে যাবে আপনার দোরগোড়ায়।" },
];

/* ---------------- ক্রেতাদের মতামত ---------------- */
// TODO: আসল ক্রেতাদের মতামত বসান
export const testimonials = [
  {
    name: "ক্রেতা ১",
    role: "গৃহিণী",
    text: "ডিমগুলো সবসময় তাজা পাই, বাচ্চারা খুব পছন্দ করে। ডেলিভারিও সময়মতো।",
  },
  {
    name: "ক্রেতা ২",
    role: "নতুন খামারি",
    text: "বাচ্চার সাথে যে পরামর্শ দিয়েছেন তাতে প্রথম ব্যাচেই ভালো ফল পেয়েছি।",
  },
  {
    name: "ক্রেতা ৩",
    role: "রেস্টুরেন্ট মালিক",
    text: "পাইকারি দামে নিয়মিত ডিম ও ড্রেসিং করা কোয়েল নিই — মান সবসময় ভালো।",
  },
];

/* ---------------- আমাদের সম্পর্কে ---------------- */
export const about = {
  story: [
    `${FARM_NAME} একটি পারিবারিক কোয়েল খামার। ${site.founded} সালে মাত্র কয়েকশো পাখি দিয়ে শুরু করে আজ আমাদের খামারে হাজারো কোয়েল।`,
    "আমাদের লক্ষ্য খুব সহজ — মানুষের কাছে নিরাপদ, তাজা ও সাশ্রয়ী প্রোটিন পৌঁছে দেওয়া, আর নতুন উদ্যোক্তাদের কোয়েল পালনে সফল হতে সাহায্য করা।",
    "প্রতিটি পাখি পরিচ্ছন্ন শেডে, পরিমিত আলো-বাতাসে ও সুষম খাবারে বড় হয়। ভেটেরিনারি ডাক্তারের পরামর্শে নিয়মিত টিকা ও স্বাস্থ্য পরীক্ষা করা হয়।",
  ],
  values: [
    { icon: "🤝", title: "সততা", desc: "সঠিক ওজন, সঠিক দাম, সঠিক তথ্য।" },
    {
      icon: "🌱",
      title: "প্রাকৃতিক পদ্ধতি",
      desc: "হরমোনমুক্ত সুষম খাবার ও পরিষ্কার পানি।",
    },
    {
      icon: "📚",
      title: "জ্ঞান ভাগাভাগি",
      desc: "নতুন খামারিদের জন্য ফ্রি পরামর্শ।",
    },
  ],
  timeline: [
    { year: "২০২২", text: "কয়েকশো পাখি নিয়ে খামারের যাত্রা শুরু।" },
    { year: "২০২৩", text: "নিজস্ব ইনকিউবেটর বসিয়ে বাচ্চা উৎপাদন শুরু।" },
    { year: "২০২৪", text: "আশেপাশের এলাকায় হোম ডেলিভারি চালু।" },
    { year: "২০২৫", text: "দোকান ও রেস্টুরেন্টে পাইকারি সরবরাহ শুরু।" },
  ],
};

/* ---------------- গ্যালারি ---------------- */
export const gallery: Photo[] = [
  images.hero,
  images.farmCage,
  images.eggsCarton,
  images.chicks1Week,
  images.layingQuail,
  images.farmFeeding,
  images.eggsHeap,
  images.chicksDayOld,
  images.eggInHand,
  images.chicks2Week,
  images.eggsBowl,
  images.chickDay1,
  images.eggsBoiled,
  images.chicksDay7,
  images.eggsPeeled,
  images.eggsFry,
  images.eggsBreakfast,
  images.quailRoast,
];

/* ---------------- প্রশ্নোত্তর ---------------- */
export const faqs = [
  {
    q: "কোয়েলের ডিম কেন খাবেন?",
    a: "কোয়েলের ডিমে প্রোটিন, আয়রন ও ভিটামিন বি-১২ প্রচুর থাকে। শিশু ও বয়স্কদের জন্য বিশেষ উপকারী।",
  },
  {
    q: "পাইকারি অর্ডার নেন?",
    a: "হ্যাঁ, দোকান, রেস্টুরেন্ট ও খামারিদের জন্য পাইকারি দামে সরবরাহ করা হয়।",
  },
  {
    q: "নতুন খামার শুরু করতে সাহায্য করেন?",
    a: "অবশ্যই। বাচ্চা কেনার সাথে খাবার, শেড ও যত্ন নিয়ে ফ্রি পরামর্শ দেওয়া হয়।",
  },
  {
    q: "কোন কোন এলাকায় ডেলিভারি দেন?",
    a: "খামারের আশেপাশের এলাকায় হোম ডেলিভারি দেওয়া হয়। দূরের অর্ডারের জন্য কুরিয়ারে পাঠানো যায় — কল করে জেনে নিন।",
  },
  {
    q: "কীভাবে টাকা পরিশোধ করব?",
    a: "ক্যাশ অন ডেলিভারি, বিকাশ বা নগদে পেমেন্ট করতে পারেন।",
  },
  {
    q: "ডিম কতদিন ভালো থাকে?",
    a: "সাধারণ তাপমাত্রায় প্রায় ১০–১৫ দিন, আর ফ্রিজে রাখলে ৩–৪ সপ্তাহ পর্যন্ত ভালো থাকে।",
  },
];

/* ---------------- ব্লগ / পরামর্শ ---------------- */
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: Photo;
  sections: { heading?: string; paragraphs?: string[]; list?: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "quail-egg-benefits",
    title: "কোয়েলের ডিমের ৭টি উপকারিতা",
    excerpt:
      "ছোট্ট এই ডিমে লুকিয়ে আছে প্রোটিন, আয়রন আর ভিটামিনের ভাণ্ডার। জেনে নিন কেন প্রতিদিনের খাবারে কোয়েলের ডিম রাখবেন।",
    date: "১০ নভেম্বর ২০২৬",
    readTime: "৪ মিনিট",
    image: images.eggsBowl,
    sections: [
      {
        paragraphs: [
          "আকারে মুরগির ডিমের প্রায় পাঁচ ভাগের এক ভাগ হলেও ওজন অনুযায়ী কোয়েলের ডিমে পুষ্টি উপাদান বেশ ঘন। সাধারণত ৪–৫টি কোয়েলের ডিম একটি মুরগির ডিমের সমান।",
        ],
      },
      {
        heading: "যে কারণে কোয়েলের ডিম খাবেন",
        list: [
          "উচ্চমানের প্রোটিন — পেশি গঠন ও শরীরের ক্ষয়পূরণে সাহায্য করে।",
          "আয়রন — রক্তের হিমোগ্লোবিন তৈরিতে ভূমিকা রাখে।",
          "ভিটামিন বি-১২ — স্নায়ু ও রক্তকণিকার জন্য জরুরি।",
          "সেলেনিয়াম ও জিংক — রোগ প্রতিরোধ ক্ষমতায় সহায়ক।",
          "রিবোফ্লাভিন (বি-২) — খাবারকে শক্তিতে রূপান্তরে সাহায্য করে।",
          "ছোট আকার — শিশুদের টিফিনে বা স্ন্যাকসে সহজে দেওয়া যায়।",
          "সাশ্রয়ী — অল্প দামে পুষ্টিকর খাবার।",
        ],
      },
      {
        heading: "কতটা খাবেন?",
        paragraphs: [
          "সুস্থ প্রাপ্তবয়স্করা দিনে ৩–৬টি এবং শিশুরা ২–৩টি কোয়েলের ডিম খেতে পারে। যাদের ডিমে অ্যালার্জি বা বিশেষ স্বাস্থ্য সমস্যা আছে, তারা খাওয়ার আগে ডাক্তারের পরামর্শ নিন।",
        ],
      },
    ],
  },
  {
    slug: "start-quail-farming",
    title: "কোয়েল পালন শুরু করার সম্পূর্ণ গাইড",
    excerpt:
      "অল্প জায়গা আর কম পুঁজিতে লাভজনক ব্যবসা — কোয়েল পালন। শেড, খাঁচা, খাবার আর যত্নের খুঁটিনাটি এক জায়গায়।",
    date: "২৫ অক্টোবর ২০২৬",
    readTime: "৬ মিনিট",
    image: images.farmCage,
    sections: [
      {
        paragraphs: [
          "কোয়েল দ্রুত বড় হয়, ৬–৭ সপ্তাহেই ডিম দেওয়া শুরু করে এবং রোগবালাই তুলনামূলক কম। তাই বাড়ির ছাদ বা উঠানেও ছোট পরিসরে কোয়েল পালন শুরু করা যায়।",
        ],
      },
      {
        heading: "১. জায়গা ও খাঁচা",
        list: [
          "প্রতিটি প্রাপ্তবয়স্ক কোয়েলের জন্য প্রায় ১২০–১৫০ বর্গ সেন্টিমিটার জায়গা দরকার।",
          "খাঁচার মেঝে সামান্য ঢালু রাখুন যাতে ডিম গড়িয়ে সামনে চলে আসে।",
          "শেডে যথেষ্ট আলো-বাতাস রাখুন, কিন্তু সরাসরি বৃষ্টি ও ঠান্ডা বাতাস ঠেকান।",
        ],
      },
      {
        heading: "২. খাবার ও পানি",
        list: [
          "বাচ্চা অবস্থায় ২৪–২৭% প্রোটিনযুক্ত স্টার্টার খাবার দিন।",
          "ডিম পাড়া কোয়েলকে ২০–২২% প্রোটিন ও পর্যাপ্ত ক্যালসিয়ামযুক্ত লেয়ার খাবার দিন।",
          "একটি প্রাপ্তবয়স্ক কোয়েল দিনে প্রায় ২০–২৫ গ্রাম খাবার খায়।",
          "সবসময় পরিষ্কার ও তাজা পানি রাখুন।",
        ],
      },
      {
        heading: "৩. আলো",
        paragraphs: [
          "ভালো ডিম উৎপাদনের জন্য দিনে ১৪–১৬ ঘণ্টা আলো প্রয়োজন। শীতকালে সন্ধ্যায় বাতি জ্বালিয়ে আলোর সময় বাড়িয়ে দিন।",
        ],
      },
      {
        heading: "৪. স্বাস্থ্য ও পরিচ্ছন্নতা",
        list: [
          "নিয়মিত বিষ্ঠা পরিষ্কার করুন এবং শেডে জীবাণুনাশক ব্যবহার করুন।",
          "অসুস্থ পাখি দেখলে সঙ্গে সঙ্গে আলাদা করুন।",
          "স্থানীয় প্রাণিসম্পদ অফিস বা ভেটেরিনারি ডাক্তারের পরামর্শে টিকা দিন।",
        ],
      },
      {
        paragraphs: [
          `শুরু করতে চান? ${FARM_NAME} থেকে বাচ্চা বা মা পাখি নিলে সেটআপ নিয়ে ফ্রি পরামর্শ পাবেন।`,
        ],
      },
    ],
  },
  {
    slug: "quail-chick-care",
    title: "কোয়েলের বাচ্চার যত্ন: প্রথম ২১ দিন",
    excerpt:
      "বাচ্চার প্রথম তিন সপ্তাহই সবচেয়ে গুরুত্বপূর্ণ। তাপমাত্রা, খাবার ও পানির সঠিক ব্যবস্থাপনা জানুন।",
    date: "১২ অক্টোবর ২০২৬",
    readTime: "৫ মিনিট",
    image: images.chicks1Week,
    sections: [
      {
        paragraphs: [
          "কোয়েলের বাচ্চা খুব ছোট ও নাজুক। প্রথম ২১ দিন ঠিকমতো ব্রুডিং করতে পারলে মৃত্যুহার অনেক কমে যায় এবং পরে ভালো উৎপাদন পাওয়া যায়।",
        ],
      },
      {
        heading: "ব্রুডারের তাপমাত্রা",
        list: [
          "প্রথম সপ্তাহ: ৩৫–৩৭° সেলসিয়াস",
          "দ্বিতীয় সপ্তাহ: ৩২–৩৪° সেলসিয়াস",
          "তৃতীয় সপ্তাহ: ২৮–৩০° সেলসিয়াস",
          "বাচ্চারা বাতির নিচে জড়ো হলে বুঝবেন ঠান্ডা লাগছে, আর দূরে সরে হাঁপালে বুঝবেন গরম বেশি।",
        ],
      },
      {
        heading: "খাবার ও পানি",
        list: [
          "প্রথম দিন থেকেই মিহি স্টার্টার খাবার দিন — কাগজ বা ট্রেতে ছড়িয়ে।",
          "পানির পাত্র অগভীর রাখুন বা পাত্রে ছোট পাথর দিন, যাতে বাচ্চা ডুবে না যায়।",
          "প্রথম ২–৩ দিন পানিতে সামান্য গ্লুকোজ ও ভিটামিন দেওয়া যায়।",
        ],
      },
      {
        heading: "বিছানা ও পরিচ্ছন্নতা",
        paragraphs: [
          "প্রথম সপ্তাহে মসৃণ কাগজের বদলে খসখসে কাগজ বা চটের বস্তা ব্যবহার করুন, যাতে পা পিছলে না যায়। প্রতিদিন বিছানা পরিষ্কার রাখুন।",
        ],
      },
    ],
  },
  {
    slug: "quail-egg-recipes",
    title: "কোয়েলের ডিমের ৩টি মজাদার রেসিপি",
    excerpt:
      "ডিম ভুনা থেকে স্টেশনের মতো ঝাল ডিম ভাজা — ঘরেই বানিয়ে ফেলুন কোয়েলের ডিমের জনপ্রিয় পদ।",
    date: "২৮ সেপ্টেম্বর ২০২৬",
    readTime: "৩ মিনিট",
    image: images.eggsFry,
    sections: [
      {
        heading: "ডিম সেদ্ধ ও খোসা ছাড়ানোর সহজ উপায়",
        paragraphs: [
          "ফুটন্ত পানিতে ডিম দিয়ে ৩–৪ মিনিট সেদ্ধ করুন, তারপর সঙ্গে সঙ্গে ঠান্ডা পানিতে ২ মিনিট রাখুন। হালকা চাপ দিয়ে গড়িয়ে নিলে খোসা সহজেই উঠে আসবে।",
        ],
      },
      {
        heading: "১. কোয়েলের ডিম ভুনা",
        list: [
          "২০টি সেদ্ধ ডিম হালকা ভেজে নিন।",
          "তেলে পেঁয়াজ বাদামি করে আদা-রসুন, হলুদ, মরিচ ও ধনিয়া গুঁড়া কষান।",
          "টমেটো দিয়ে মসলা নরম হলে ডিম দিন, অল্প পানি দিয়ে ৫ মিনিট রান্না করুন।",
          "শেষে গরম মসলা ও ধনেপাতা ছিটিয়ে নামান।",
        ],
      },
      {
        heading: "২. ঝাল ডিম ভাজা (স্টেশন স্টাইল)",
        list: [
          "সেদ্ধ ডিমে লবণ, মরিচ ও হলুদ মাখিয়ে কড়া করে ভেজে নিন।",
          "উপরে বিট লবণ, চাট মসলা আর কাঁচা মরিচ কুচি ছিটিয়ে গরম গরম পরিবেশন করুন।",
        ],
      },
      {
        heading: "৩. ডিমের সালাদ",
        list: [
          "সেদ্ধ ডিম অর্ধেক করে কাটুন।",
          "শসা, টমেটো, পেঁয়াজ ও লেবুর রসের সাথে মিশিয়ে নিন।",
          "লবণ ও গোলমরিচ দিয়ে পরিবেশন করুন — হালকা নাস্তার জন্য দারুণ।",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
