// ─────────────────────────────────────────────────────────────
// CV CONTENT — from "Academic Curriculum Vitae_Eliesta Handitya_Updated2026.pdf" (5 Dec 2026 version)
// Entries with `href` become clickable links; hovering shows a
// thumbnail preview (`thumbnail` image in /public, or a color block).
// ─────────────────────────────────────────────────────────────

export type CvEntry = {
  period: string;
  title: string;
  place?: string;
  note?: string;
  href?: string;
  thumbnail?: string;
  color?: string;
  /** sub-items listed under the entry (e.g. the projects within a degree) */
  subs?: { title: string; href?: string }[];
};

export type CvSection = { heading: string; entries: CvEntry[] };

/** Anchor id for a CV section, e.g. "Curatorial experience" → "curatorial-experience". */
export const sectionId = (heading: string) =>
  heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const profile = {
  name: "Eliesta Handitya",
  role: "Independent researcher · editor · writer",
  bio: [
    "Eliesta Handitya (b. 1998) is an independent researcher, editor, and writer walking across interdisciplinary practice. She has been collaborating with various cultural institutions in Indonesia and internationally. Eliesta graduated in Cultural Anthropology from Universitas Gadjah Mada (2021) and trained as a spatial researcher/practitioner (2025–2026) in the MA Research Architecture at the Centre for Research Architecture, Goldsmiths, University of London, supported by Forensic Architecture scholarship.",
    "She is interested in the intersectionalities between urban communities, social-technological studies, socioecological justice, and cultural labour issues. Her work brings together ethnography, community facilitation, and the spatial/visual method to investigate how infrastructural development disrupts/destroys the rights of human and more-than-human life. She is also deepening her practice on how cultural and social movements become ways in weaving mutual collaboration, practicing collective care to sustain equality and justice, and creating space to co-produce knowledge.",
  ],
  contacts: [{ label: "listahanditya@gmail.com", href: "mailto:listahanditya@gmail.com" }],
};

export const cv: CvSection[] = [
  {
    heading: "Education",
    entries: [
      {
        period: "2025–2026",
        title: "MA Research Architecture",
        place: "the Centre for Research Architecture, Goldsmiths, University of London",
        subs: [
          {
            title: "MA Final Studio Project — Countermapping Mega Hydropower Frontier: The Case of Water and Land Expropriation by Poso Energy in Central Sulawesi",
            href: "https://countermapping-poso-megahydrodam.com/",
          },
          {
            title: "MA Dissertation — Unseen Witnesses: An Invisible Socio-ecological Violence of the Poso Mega Hydropower Frontier",
            href: "https://drive.google.com/file/d/1eufKkOZfoRH0_thM8LfG3v9DH9euWIi5/view?usp=sharing",
          },
        ],
      },
      {
        period: "2016–2021",
        title: "BA (hons) in Cultural Anthropology",
        place: "Universitas Gadjah Mada, Indonesia — graduated December 2021",
        note: "Undergraduate journal article: “Bersiasat Dalam Kerentanan: Pekerja Kreatif di Masa Covid-19”",
        href: "https://doi.org/10.22146/la.6777",
      },
    ],
  },
  {
    heading: "Award",
    entries: [
      {
        period: "Sep 2025 – Sep 2026",
        title: "Forensic Architecture Scholarship — fellowship awardee",
        place: "MA in Research Architecture, the Centre for Research Architecture, Goldsmiths, University of London",
        note: "Role: conducting academic research with various publication streams (website, video, dissertation, boardgame), collaborating with the grassroots community in Poso, the Institut Mosintuwu.",
      },
    ],
  },
  {
    heading: "Research experience",
    entries: [
      {
        period: "Feb 2026 – present",
        title: "Part-time research investigator, ASF-ID (Architecture Sans Frontières-Indonesia), Malang chapter",
        place: "spatial investigation of the Kanjuruhan police violence toward football supporters killing in 2022 (ongoing project)",
        note: "Role: open source investigator and spatial analyst.",
      },
      {
        period: "Mar 2025",
        title: "Resource person, Koalisi KOPI Mura Rame’s residency programme",
        place: "with Hutan Itu Indonesia, Terasmitra, and Bakudapan Food Study Group — Larantuka, East Nusa Tenggara",
        note: "Role: co-facilitating the research-practice for advocating sustainable food systems in East Nusa Tenggara.",
      },
      {
        period: "Oct 2024 – Aug 2025",
        title: "Junior researcher and writer — “Future Demand for Care: Lessons from Indonesia”",
        place: "The SMERU Research Institute with The Australian National University and Investing In Women (AU)",
        note: "Role: research planning and facilitation, ethnographic fieldwork coordinator in Jakarta Selatan and Kota Padang, writer and editor for the final reporting.",
        href: "https://smeru.or.id/en/research/future-demand-care-work-lessons-indonesia",
      },
      {
        period: "Mar – Jun 2023",
        title: "Project researcher — “The Flavour of Power”, Bakudapan Food Study Group solo exhibition",
        place: "Yamaguchi Center for Arts and Media [YCAM], Japan",
        note: "Role: research planning and facilitation, ethnography researcher and facilitator for public activation in Japan, co-writer and co-editor for the exhibition’s publication.",
        href: "https://artnewsjapan.com/article/1191",
      },
      {
        period: "Jul – Oct 2022",
        title: "Project researcher — ethnography and Cultural Resource Management, KCBN Muarajambi",
        place: "D+, with Prananda Luffiansyah Malasan and Raditya A. Taepoer, for the Ministry of Education and Culture of Indonesia",
        note: "Role: research planning, coordination, fieldwork researcher, and analyst.",
        href: "https://www.instagram.com/peopleofdplus/",
      },
      {
        period: "Oct – Nov 2021",
        title: "Ethnography researcher, PUSTEK UGM",
        place: "Mangrove ecotourism development in Batam, Riau Islands",
        note: "Role: fieldwork researcher, co-facilitating discussion with government bodies and communities in Galang Baru island.",
      },
      {
        period: "Mar – May 2021",
        title: "Qualitative research specialist — young mothers’ perspectives on nutrition in West Java",
        place: "Future Food Institute (ITL) with ITB Design-Ethnography Lab",
        note: "Role: research planning and facilitation, fieldwork coordinator in Bandung, Sukabumi, and Jakarta, writer and editor for the final report, presenting findings to clients.",
        href: "https://designethno.id/",
      },
      {
        period: "Aug – Oct 2020",
        title: "Research assistant — the creative economy movement in West Java",
        place: "ITB Design-Ethnography Lab with the Department of Tourism and Culture of Bandung",
        note: "Role: research planning and facilitation, fieldwork coordinator in West Java, writer and editor for the final report.",
        href: "https://designethno.id/",
      },
    ],
  },
  {
    heading: "Conference / workshop / presentation",
    entries: [
      {
        period: "Apr 2023",
        title: "Guest lecturer, Musashino Art University",
        place: "Art and Communication online class on “The Flavour of Power” (YCAM)",
        note: "Role: co-facilitating the class in discussing food and politics in Indonesia during Japan colonisation.",
      },
      {
        period: "1–3 Dec 2022",
        title: "Presenter, Climate Futures #1: Cultures, Climate Crisis and Disappearing Ecologies",
        place: "NTU Centre for Contemporary Art Singapore and KONNECT ASEAN, Jakarta — Struggles for Sovereignty (presented in English)",
      },
      {
        period: "Oct – Nov 2022",
        title: "Co-organiser, The Soils Project Workshop",
        place: "with TarraWarra Museum of Art and Van Abbemuseum — Healesville, Victoria, Australia (presented in English)",
      },
    ],
  },
  {
    heading: "Curatorial experience",
    entries: [
      {
        period: "18–20 Nov 2026",
        title: "Facilitator, The Hunger Tales boardgame — UK edition",
        place: "a negotiation-based role-play game on food and geopolitics, with curator Matthew Austin, Bristol, supported by British Council",
        note: "Role: co-facilitating game playing and discussion about the food systems and how it impacts farmers in the UK.",
      },
      {
        period: "Oct – Nov 2026",
        title: "Co-organiser, What Comes After Fire(s)? — solidarity fundraiser for Kalimantan forest fire",
        place: "with Reference Point, London",
        note: "Role: leading and coordinating with the collaborators and beneficiaries in London and the grassroots communities in Central and West Kalimantan.",
      },
      {
        period: "May 2026",
        title: "Co-organiser, independent screening of “Pig Feast: Colonialism in Our Time”",
        place: "documentary of Indonesia’s colonisation of Papua directed by Dandhy Dwi Laksono and Cypri Paju Dale — with Reference Point (London) & WITNESS (New York)",
        note: "Role: leading and coordinating the event with the collaborators, organising publishing materials for the invitee and public.",
      },
      {
        period: "Jul 2022 – Jun 2023",
        title: "Co-curator, “School of Soil Futures”",
        place: "an online school for soils practitioners — Struggles for Sovereignty with Arts Catalyst (UK), 6 online sessions supported by British Council",
        note: "Role: co-curating the online pedagogy space with a UK-based organisation, writing and editing publication materials, co-facilitating classes.",
        href: "https://soilfutures.artscatalyst.org/the-school-of-soil-futures/",
      },
      {
        period: "May 2021 – 2025",
        title: "Co-curator, “The Soils Project”",
        place: "long-term curatorial research project on decolonisation practice — Struggles for Sovereignty (ID), Van Abbemuseum (NL), TarraWarra Museum of Art (AU)",
        note: "Role: curatorial thinking and decision making, writing and editing publication materials for 4 years, co-facilitating discussion with Indigenous communities across Indonesia and among collaborators.",
      },
      {
        period: "Oct – Nov 2024",
        title: "Artist, Spicebond: Indische Keuken (with Ersya Ruswandono)",
        place: "exploring food and gender in urban Dutch-Indies colonial cities — ICAD 2024: Unexpected, Grandkemang, Jakarta Selatan",
      },
      {
        period: "Jun – Nov 2024",
        title: "Co-curator, Soils — second iteration",
        place: "Van Abbemuseum, Eindhoven, the Netherlands",
      },
      {
        period: "Aug – Nov 2023",
        title: "Co-curator, The Soils — first iteration",
        place: "TarraWarra Museum of Art, Healesville, Australia",
      },
      {
        period: "Nov 2023",
        title: "Collaborator, The Hunger Tales exhibition",
        place: "Bakudapan × SimpaSio Institute × Forum Sudut Pandang, Jakarta",
        note: "Role: co-organising exhibition strategy and facilitating discussion on the residency experience in Jakarta.",
      },
      {
        period: "Aug 2023",
        title: "Artist resident, Pekan Kebudayaan Nasional 2023",
        place: "with SimpaSio Institute and Bakudapan, Larantuka, East Nusa Tenggara",
        note: "Role: organising residency and research about food systems and culture in Larantuka through the boardgame and filmmaking.",
      },
      {
        period: "Nov 2021",
        title: "Co-collaborator, Jogja Biennale XVI — A Pond is the Reverse of an Island",
        place: "curated by Bodies of Power / Power for Bodies",
      },
    ],
  },
  {
    heading: "Editorial experience",
    entries: [
      {
        period: "Aug 2024 – Sep 2026",
        title: "Book editor (EN), MULTIDOSE",
        place: "Local Architecture Bureau (LAB), Bandung",
        note: "Role: leading an interdisciplinary team (writer, architects, and designers) for the end-to-end editorial thinking and decision making from research to publication.",
        href: "https://www.l-a-b.id/",
      },
      {
        period: "Jan 2025 – Jul 2026",
        title: "Book editor, “Yang Datang Setelah Jawaban” (ID)",
        place: "memoir of Lian Gogali, community leader of Institut Mosintuwu, a grassroots organisation focused on women’s reconciliation in post-conflict Poso and socio-ecological justice",
        note: "Role: editing, coordinating, and co-lead editorial process of the memoir.",
        href: "https://nemupublishing.com/buku/yang-datang-setelah-jawaban/",
      },
      {
        period: "Oct 2025",
        title: "Editor, “Buku Putih Valuasi Kerusakan Rempang Eco City” (EN/ID)",
        place: "Trend Asia and Transparency International Indonesia",
        note: "Role: editing, coordinating, and co-lead editorial process.",
        href: "https://ti.or.id/wp-content/uploads/2026/01/White-Paper_-Economic-Valuation-of-Rempang-Eco-City-_Eng.pdf",
      },
      {
        period: "Nov 2023",
        title: "Editor and writer — “Displaced, Went to Some(No)Where”",
        place: "illustrated book exploring the historical narratives of Vietnam refugees in Galang Island, Batam, Indonesia post Vietnam War (ID)",
        note: "Role: editing, coordinating, and co-lead editorial process.",
        href: "https://drive.google.com/file/d/1y9kNMi3RyJqXaAxi4QaIZE6YkB087OKz/view?usp=sharing",
      },
      {
        period: "Jul 2019",
        title: "Co-editor, UNFPA Rapid Assessment of gender-based violence",
        place: "“Suara-Suara Perempuan Menolak Kekerasan Berbasis Gender Pasca Bencana di Sulawesi Tengah” (ID) — Palu, Sigi, Donggala, Central Sulawesi",
        note: "Role: copyediting and coordinating with the editing supervisor.",
      },
    ],
  },
  {
    heading: "Other cultural projects",
    entries: [
      {
        period: "29 Feb – 3 Mar 2024",
        title: "Cultural interpreter, Independent Curators International (ICI) Curatorial Intensive",
        place: "Yogyakarta (presented in English)",
      },
    ],
  },
  {
    heading: "Community works",
    entries: [
      {
        period: "2020 – present",
        title: "Co-founder, Struggles for Sovereignty: Land, Water, Farming, Food (SFS)",
        place: "a collective platform focusing on social and ecological justice",
        note: "Role: curatorial thinking and decision making, writing and editing publication materials for 4 years, co-facilitating discussion with collaborators (artists, academia, activists and practitioners).",
        href: "https://strugglesforsovereignty.net/",
      },
      {
        period: "2019 – present",
        title: "Research member, Bakudapan Food Study Group",
        place: "an art collective in Yogyakarta discussing food & climate issues through ethnographic narrative, workshop, performance, residency, boardgame, film, and other visual registers",
        note: "Role: curatorial thinking and decision making, writing and editing publication materials.",
        href: "https://bakudapan.com/en/",
      },
      {
        period: "2019 – present",
        title: "Member, School of Improper Education",
        place: "Kunci Study Group and Collective, Yogyakarta",
      },
      {
        period: "2019 – present",
        title: "Co-founder, Poppakultura",
        place: "an independent editorial project spreading critical thought and ideas through popular publication platforms",
      },
    ],
  },
];
