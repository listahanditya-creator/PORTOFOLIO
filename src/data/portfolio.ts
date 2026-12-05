// ─────────────────────────────────────────────────────────────
// PORTFOLIO CONTENT — from the "2026_portfolio" Google Slides deck,
// in the same order as the slides. Each item becomes a draggable note.
// `category` must be one of CATEGORIES (used by the landing page links).
// Images live in /public/portfolio/ — `images[0]` is the note's cover,
// the rest show as a gallery when the note is opened.
// ─────────────────────────────────────────────────────────────

export const CATEGORIES = [
  "Workshop",
  "Writing",
  "Research",
  "Curatorial",
  "Editorial Projects",
  "Community Works",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type PortfolioLink = { label: string; href: string };

export type PortfolioItem = {
  slug: string;
  title: string;
  category: Category;
  year: string;
  summary: string;
  color?: string;
  images?: string[];
  /** images are pages of a document: read them as a book instead of a photo grid */
  book?: "single" | "spread";
  links?: PortfolioLink[];
};

const imgs = (slug: string, n: number) =>
  Array.from({ length: n }, (_, i) => `/portfolio/${slug}-${i + 1}.jpg`);

export const portfolio: PortfolioItem[] = [
  {
    slug: "countermapping-poso",
    title: "Countermapping Mega Hydropower Frontier",
    category: "Research",
    year: "2025–2026",
    summary:
      "MA Final Studio Project, MA Research Architecture, the Centre for Research Architecture, Goldsmiths, University of London. Countermapping Mega Hydropower Frontier: The Case of Water and Land Expropriation by Poso Energy in Central Sulawesi.",
    images: ["/thumbs/4fa3ff93f76d.jpg"],
    links: [{ label: "Visit the project", href: "https://countermapping-poso-megahydrodam.com/" }],
  },
  {
    slug: "unseen-witnesses",
    title: "Unseen Witnesses",
    category: "Research",
    year: "2026",
    summary:
      "MA Dissertation, MA Research Architecture, the Centre for Research Architecture, Goldsmiths, University of London. Unseen Witnesses: An Invisible Socio-ecological Violence of the Poso Mega Hydropower Frontier.",
    // all 72 pages of the final dissertation (submitted 10 Sep 2026), read as a page gallery
    images: Array.from({ length: 72 }, (_, i) => `/portfolio/dissertation/page-${String(i + 1).padStart(2, "0")}.jpg`),
    book: "single",
    links: [
      {
        label: "Dissertation (PDF)",
        href: "https://drive.google.com/file/d/1eufKkOZfoRH0_thM8LfG3v9DH9euWIi5/view?usp=sharing",
      },
    ],
  },
  {
    slug: "multidose",
    title: "MULTIDOSE",
    category: "Editorial Projects",
    year: "2024–2026",
    summary:
      "Multidose is a monograph of LAB, a Bandung-based design entity that embraces the process of thinking, learning, and exploring. Presented in slice-of-life documentations from a decade of their design journey, this book extracts an array of daily archives involving design methods and manifestations from the LAB point of view. This book is a go-to daily dose to celebrate the readers’ passion for diving into architectural practices. From years of a roller coaster ride and bittersweet moments conveyed in this book, Multidose will shed light as a guide toward the long walks architects take in learning and inhabiting the world.",
    // pages of the excerpt "Multidose_LAB.pdf" (cover, title, colophon, contents, preface, Part I)
    images: Array.from({ length: 8 }, (_, i) => `/portfolio/multidose-book-${i + 1}.jpg`),
    book: "spread", // the excerpt's pages are already two-page spreads
    links: [
      { label: "Excerpt", href: "/portfolio/multidose-excerpt.pdf" },
      { label: "Local Architecture Bureau", href: "https://www.l-a-b.id/" },
    ],
  },
  {
    slug: "yang-datang-setelah-jawaban",
    title: "Yang Datang Setelah Jawaban",
    category: "Editorial Projects",
    year: "2025–2026",
    summary: "Book editor of the memoir of Lian Gogali (ID).",
    images: imgs("yang-datang-setelah-jawaban", 1),
    links: [{ label: "Nemu Publishing", href: "https://nemupublishing.com/buku/yang-datang-setelah-jawaban/" }],
  },
  {
    slug: "what-comes-after-fires",
    title: "What Comes After Fire(s)?",
    category: "Community Works",
    year: "2026",
    summary: "Solidarity fundraiser for the Kalimantan forest fires, collaborating with Reference Point, London.",
    images: [
      "/portfolio/what-comes-after-fires-poster.jpg",
      "/portfolio/what-comes-after-fires-1.jpg",
      "/portfolio/what-comes-after-fires-3.jpg",
      "/portfolio/what-comes-after-fires-4.jpg",
      "/portfolio/what-comes-after-fires-content-1.jpg",
      "/portfolio/what-comes-after-fires-content-2.jpg",
    ],
  },
  {
    slug: "twioh",
    title: "The World is Our Household!",
    category: "Community Works",
    year: "2021–2022",
    summary:
      "Our FORUM brought together practitioners from across the ‘The World is Our Household!’ (TWIOH) programme strands through a range of activities both online and offline. Responding to the realities and urgencies of the Covid-19 pandemic, we developed the TWIOH FORUM in a dispersed network model, rather than a single gathering. This allowed us to connect with initiatives far beyond our locality in Yogyakarta, and to distribute resources to support their ongoing work, or allow them to develop new activities with/in their own communities and contexts.",
    images: imgs("twioh", 1),
    links: [{ label: "Struggles for Sovereignty", href: "https://strugglesforsovereignty.net/" }],
  },
  {
    slug: "flavour-of-power",
    title: "The Flavour of Power",
    category: "Research",
    year: "2023",
    summary:
      "Bakudapan Food Study Group solo exhibition, Yamaguchi Center for Arts and Media [YCAM], Yamaguchi Prefecture, Japan — preliminary research (Nov 2021 – Jan 2023) and field research in Yamaguchi (Oct – Nov 2022).",
    images: imgs("flavour-of-power", 5),
    links: [{ label: "YCAM archive", href: "https://www.ycam.jp/en/archive/works/along-the-archival-grain-installation/" }],
  },
  {
    slug: "spicebond",
    title: "Spicebond: Indische Keuken",
    category: "Research",
    year: "2024",
    summary:
      "Spicebond: Indische Keuken is a collaborative project by Ersya Ruswandono and Eliesta Handitya that explores the traces of Indische Keuken (Indo-Dutch Cuisine) within the Indonesian archipelago, focusing on the experiences of women in urban realms during Dutch Indies colonial history. Utilising a mix of colonial archive fragments — from recipes, articles, photographs, video, pamphlets — the project uncovers and reinterprets narratives of early 20th-century urban life in Java. By examining Indisch Kookboek: 1381 Recepten by Catenius Van Der Meijden, the artists delve into how women navigated their roles in the kitchen, shaping the unique blend of diverse cultural influences that define our food culture today. Featured at ICAD 2024: Unexpected, Grandkemang, Jakarta Selatan.",
    images: imgs("spicebond", 5),
    links: [
      { label: "Documentation", href: "https://drive.google.com/file/d/1XgX9tCrFPoAoAi1kH0qMdYfCj9TrY1PC/view?usp=sharing" },
    ],
  },
  {
    slug: "soils-project",
    title: "The Soils Project — Struggles for Sovereignty",
    category: "Curatorial",
    year: "2021–2025",
    summary:
      "Since 2021, SFS has been working as one of three curatorial partners, together with Van Abbemuseum and TarraWarra Museum of Art, developing The Soils Project, a multi-part translocal initiative that explores the entangled histories of colonialism between the Netherlands, Australia, and Indonesia, and the devastating effects these colonialisms and imperialisms have had and continue to play in the destruction of communities and ecologies in each context. For the duration of The Soils Project, SFS have been collaborating with Lian Gogali and Martince Baleona from Institut Mosintuwu, and Yurni Sadariah, member of Rangan adat community and PEREMPUAN AMAN as Soils Project Fellows; as well as with Badan Kajian Pertanahan (Bunga Siagian & Ismal Muntaha), Moelyono and Riar Rizaldi for the webinars and exhibitions.",
    images: imgs("soils-project", 4),
    links: [{ label: "Watch", href: "https://www.youtube.com/watch?v=nWY5jdXrrv4" }],
  },
  {
    slug: "soils-van-abbemuseum",
    title: "The Soils Project — Van Abbemuseum",
    category: "Curatorial",
    year: "2021–2025",
    summary: "Soils at the Van Abbemuseum, Eindhoven, the Netherlands.",
    images: imgs("soils-van-abbemuseum", 2),
    links: [{ label: "Van Abbemuseum", href: "https://vanabbemuseum.nl/en/see-and-do/exhibitions-activities/soils" }],
  },
  {
    slug: "rice-narratives",
    title: "Seeding Non-Aligned Rice Narratives",
    category: "Workshop",
    year: "2024",
    summary:
      "Long Table Community Dinner. From rice farmlands to dinner tables to geopolitical arenas, rice is anything but bland. This is a conceptual dining event featuring curated dishes and a workshop discussion focused on the history and stories of rice, primarily in the contexts of Indonesia and India. Through this gathering, we seek to uncover forgotten histories of famine, challenge romanticised narratives of rice, and highlight how rice has been co-opted to serve the interests of the powerful. By doing so, we hope to spark a conversation about the true significance of rice in our lives and its potential to be a force for justice and equity.",
    images: imgs("rice-narratives", 3),
    links: [
      { label: "Documentation", href: "https://drive.google.com/file/d/1mVykDa4uVKjvjZjb5EmNnX3Y8A4nXWRO/view?usp=sharing" },
    ],
  },
  {
    slug: "kcbn-muarajambi",
    title: "KCBN Muarajambi",
    category: "Research",
    year: "2022",
    summary:
      "End-to-end ethnography research and cultural resource management, spatial revitalisation development of KCBN Muarajambi, Sumatra island, Indonesia — bridging the grand narrative of KCBN Muarajambi as a knowledge centre by designing a cultural management programme based on community participation.",
    images: imgs("kcbn-muarajambi", 2),
    links: [{ label: "People of D+", href: "https://www.instagram.com/peopleofdplus/" }],
  },
  {
    slug: "school-of-soil-futures",
    title: "School of Soil Futures",
    category: "Workshop",
    year: "2022–2023",
    summary:
      "Struggles for Sovereignty in collaboration with Arts Catalyst (Sheffield, UK) — 6 online sessions.",
    images: imgs("school-of-soil-futures", 1),
    links: [{ label: "Arts Catalyst", href: "https://artscatalyst.org/blog/reflecting-on-the-school-of-soil-futures/" }],
  },
  {
    slug: "jogja-biennale",
    title: "A Pond is the Reverse of an Island",
    category: "Curatorial",
    year: "2021",
    summary:
      "Jogja Biennale XVI, curated by Bodies of Power / Power for Bodies — bringing together two marginalised communities in Jakarta, Indonesia (refugees and informal kampung residents) with artists, architects, activists, students, lawyers, and journalists.",
    images: imgs("jogja-biennale", 1),
    links: [
      { label: "Documentation", href: "https://drive.google.com/file/d/1n8Y1WGt_iAI4fJRID7LIlTFPLMrxvNXR/view?usp=sharing" },
    ],
  },
  {
    slug: "antiracism-book",
    title: "The Book of antirac.ism",
    category: "Editorial Projects",
    year: "2022",
    summary: "Bahasa Indonesia edition.",
    links: [
      { label: "View book", href: "https://drive.google.com/file/d/1ZqeDzltsY0RQQr79ygjyZJML_Qw0DiuE/view?usp=sharing" },
    ],
  },

  // ── Selected writing portfolio ──
  {
    slug: "aerotropolis",
    title: "Elusive promises of the Yogyakarta International Airport’s aerotropolis",
    category: "Writing",
    year: "2024",
    summary:
      "Khidir M Prawirosusanto and Eliesta Handitya. International airport and the aerotropolis zone bear national infrastructural dreams to achieve a world-class reputation for Yogyakarta. Inside Indonesia (02 Oct 2024).",
    links: [
      {
        label: "Inside Indonesia",
        href: "https://www.insideindonesia.org/archive/articles/elusive-promises-of-the-yogyakarta-international-airports-aerotropolis",
      },
    ],
  },
  {
    slug: "solidarity-infrastructures",
    title: "Solidarity Infrastructures",
    category: "Writing",
    year: "2023",
    summary:
      "Alec Steadman, Eliesta Handitya, Gatari Surya Kusuma, Sanne Oorthuizen. Supporting the Long Breath of Struggle through Cultural Practice — Soils exhibition catalogue, Van Abbemuseum, Eindhoven, the Netherlands.",
    links: [{ label: "Read", href: "https://drive.google.com/file/d/1SqI3Y0PzFe0AFVplyM4-92oJN5Y0P5mH/view?usp=sharing" }],
  },
  {
    slug: "mengalami-waktu",
    title: "Mengalami Waktu dalam Gerak Kapitalisme",
    category: "Writing",
    year: "2022",
    summary: "Eliesta Handitya. Indoprogress.com.",
    links: [{ label: "Indoprogress", href: "https://indoprogress.com/2022/07/mengalami-waktu-dalam-gerak-kapitalisme/" }],
  },
  {
    slug: "barelang",
    title: "Barelang: Jembatan yang Mengurai Mimpi dan Imajinasi Modernitas",
    category: "Writing",
    year: "2022",
    summary: "Kolektif Agora.",
    links: [
      {
        label: "Kolektif Agora",
        href: "https://medium.com/kolektif-agora/barelang-jembatan-yang-mengurai-mimpi-dan-imajinasi-modernitas-774d7fbf6a18",
      },
    ],
  },
  {
    slug: "bersiasat-dalam-kerentanan",
    title: "Bersiasat Dalam Kerentanan",
    category: "Writing",
    year: "2023",
    summary: "Eliesta Handitya. Pekerja Kreatif Memaknai Waktu Kerja di Masa Covid-19 — Lembaran Antropologi.",
    links: [{ label: "Lembaran Antropologi", href: "https://jurnal.ugm.ac.id/v3/LA/article/view/6777" }],
  },
];
