import type {
  Project, ProjectCategory, ServiceItem, ExperienceItem, EducationItem, SkillCapability, SkillTool,
  ClientItem, TestimonialItem, HeroContent, AboutContent, SiteSettings, ContactMessage, MediaAsset
} from '../types';

export const initialSiteSettings: SiteSettings = {
  "website_name": "Kiki Voga Pranata — Portfolio",
  "my_name": "Kiki Voga Pranata",
  "job_title_id": "Digital Creative & Web Designer",
  "job_title_en": "Digital Creative & Web Designer",
  "email": "kvogap@gmail.com",
  "whatsapp": "6281234567890",
  "location": "Yogyakarta, Indonesia",
  "instagram": "https://instagram.com/kikivoga",
  "linkedin": "https://linkedin.com/in/kikivoga",
  "github": "https://github.com/kikivoga",
  "behance": "https://behance.net/kikivoga",
  "dribbble": "https://dribbble.com/kikivoga",
  "accent_color": "#2563EB",
  "default_seo_title_id": "Kiki Voga Pranata — Digital Creative & Web Designer",
  "default_seo_title_en": "Kiki Voga Pranata — Digital Creative & Web Designer",
  "default_seo_desc_id": "Portofolio Kiki Voga Pranata: Graphic Design, Branding, Digital Marketing, UI/UX, dan Web Development.",
  "default_seo_desc_en": "Portfolio of Kiki Voga Pranata: Graphic Design, Branding, Digital Marketing, UI/UX, and Web Development.",
  "footer_text_id": "Dirancang & dikembangkan dengan presisi.",
  "footer_text_en": "Designed & developed with precision.",
  "cv_url": ""
};

export const initialHeroContent: HeroContent = {
  "name": "KIKI VOGA PRANATA",
  "tagline_id": "Digital Creative & Web Designer",
  "tagline_en": "Digital Creative & Web Designer",
  "statement_id": "Membantu brand tampil lebih menarik melalui desain, strategi digital, dan pengalaman web.",
  "statement_en": "I create digital experiences that look good and work even better.",
  "supporting_id": "Graphic Design · Digital Marketing · Web Design · Creative Development",
  "supporting_en": "Graphic Design · Digital Marketing · Web Design · Creative Development",
  "avatar_url": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80",
  "badge_id": "Tersedia untuk proyek & kolaborasi",
  "badge_en": "Available for projects & collaboration"
};

export const initialAboutContent: AboutContent = {
  "headline_id": "Desainer, pemasar, dan pengembang web — kadang semuanya sekaligus.",
  "headline_en": "Designer, marketer, developer — sometimes all at once.",
  "bio_id": "Saya adalah digital creative berbasis di Yogyakarta dengan pengalaman lebih dari 5 tahun dalam brand identity, pemasaran digital, perancangan antarmuka web, dan pengembangan front-end. Saya percaya bahwa desain yang hebat bukan hanya memanjakan mata, tetapi juga menyelesaikan masalah bisnis dan menghasilkan dampak nyata.",
  "bio_en": "I am a digital creative based in Yogyakarta with 5+ years of experience across brand identity, digital marketing, web UI/UX design, and front-end development. I believe great design does not merely look aesthetic, but solves real business challenges and drives measurable impact.",
  "philosophy_id": "Kreatif untuk brand, profesional untuk perusahaan. Keseimbangan antara keindahan visual dan fungsi strategis.",
  "philosophy_en": "Creative enough for brands, professional enough for companies. Balancing visual craft with strategic functionality.",
  "approach_id": "Setiap proyek dimulai dari pemahaman mendalam terhadap audiens dan tujuan bisnis, diterjemahkan ke dalam konsep visual berkarakter, dan diakhiri dengan eksekusi digital yang cepat dan mudah diakses.",
  "approach_en": "Every project starts from a deep understanding of the audience and business objectives, translated into characterful visual concepts, and finalized with fast, accessible digital execution.",
  "interests_id": [
    "Tipografi Eksperimental",
    "Arsitektur Web Modern",
    "Fotografi Jalanan & Budaya",
    "Olahraga Padel",
    "Kopi Nusantara"
  ],
  "interests_en": [
    "Experimental Typography",
    "Modern Web Architecture",
    "Street & Cultural Photography",
    "Padel Sports",
    "Indonesian Specialty Coffee"
  ],
  "image_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
  "stats": []
};

export const initialCategories: ProjectCategory[] = [
  {
    "id": "cat-1",
    "slug": "branding",
    "name_id": "Branding & Identitas",
    "name_en": "Branding & Identity",
    "sort_order": 1
  },
  {
    "id": "cat-2",
    "slug": "web-design",
    "name_id": "Web & UI/UX",
    "name_en": "Web & UI/UX",
    "sort_order": 2
  },
  {
    "id": "cat-3",
    "slug": "digital-marketing",
    "name_id": "Digital Marketing & Ads",
    "name_en": "Digital Marketing & Ads",
    "sort_order": 3
  },
  {
    "id": "cat-4",
    "slug": "graphic-design",
    "name_id": "Desain Grafis & Kampanye",
    "name_en": "Graphic Design & Campaign",
    "sort_order": 4
  },
  {
    "id": "cat-5",
    "slug": "content-creation",
    "name_id": "Konten & Media",
    "name_en": "Content & Media",
    "sort_order": 5
  }
];

export const initialProjects: Project[] = [
  {
    "id": "proj-1",
    "slug": "kalasan-padel-court",
    "title_id": "Kalasan Padel Court",
    "title_en": "Kalasan Padel Court",
    "short_description_id": "Pengembangan identitas brand komprehensif, desain website interaktif, dan kampanye digital untuk fasilitas padel premier di Yogyakarta.",
    "short_description_en": "Comprehensive brand identity, interactive website design, and launch marketing campaign for a premier sports venue in Yogyakarta.",
    "client": "Kalasan Sports Club",
    "year": "2024",
    "category_id": "cat-1",
    "category_name": "Branding & Identity",
    "role_id": "Creative Director & Web Designer",
    "role_en": "Creative Director & Web Designer",
    "services": [
      "Brand Strategy",
      "Visual Identity",
      "UI/UX Design",
      "Web Development",
      "Social Media Strategy"
    ],
    "tools": [
      "Figma",
      "Adobe Illustrator",
      "React",
      "Tailwind CSS",
      "Meta Ads Manager"
    ],
    "overview_id": "Kalasan Padel Court adalah kompleks olahraga padel modern yang menggabungkan gaya hidup aktif, komunitas sosial, dan fasilitas kelas satu. Proyek ini mencakup perancangan identitas visual yang energik, arsitektur website pemesanan lapangan yang intuitif, serta strategi peluncuran media sosial.",
    "overview_en": "Kalasan Padel Court is a modern sporting and lifestyle complex bridging active leisure, social community, and premier courts. The project entailed energetic visual identity design, an intuitive court booking website, and a multi-channel social media launch campaign.",
    "challenge_id": "Padel merupakan olahraga yang relatif baru di Yogyakarta. Tantangannya adalah mengedukasi target audiens tentang padel sekaligus membangun persepsi brand yang premium namun inklusif bagi pemula maupun atlet berpengalaman.",
    "challenge_en": "Padel was a relatively new sport in the region. The primary challenge was educating the target demographic while creating a brand perception that feels premium yet welcoming to newcomers and experienced players alike.",
    "objective_id": "Membangun brand yang berkesan kuat, menyediakan sistem reservasi digital yang mulus, dan mencapai tingkat okupansi lapangan maksimal pada bulan pertama peluncuran.",
    "objective_en": "Establish a memorable brand identity, provide a seamless digital booking flow, and achieve high court occupancy within the first month of opening.",
    "strategy_id": "Memadukan warna dinamis (electric blue dan lime neon) dengan tipografi modern yang tegas, didukung antarmuka website bernavigasi cepat dan konten edukatif di Instagram & TikTok.",
    "strategy_en": "Combining dynamic color accents (electric blue & neon lime) with bold contemporary typography, backed by a high-speed web interface and bite-sized social content.",
    "creative_direction_id": "Gaya visual modern athletic dengan elemen geometris lapangan padel yang diabstraksikan menjadi motif dinamis pada kemasan, signage, dan materi digital.",
    "creative_direction_en": "Modern athletic aesthetic featuring abstracted court geometric lines applied across merchandise, on-site signage, and responsive digital interfaces.",
    "process_id": "1. Riset pasar & positioning brand padel regional\n2. Eksplorasi logo & sistem desain modular\n3. Wireframing & prototipe interaktif antarmuka web\n4. Pengembangan web front-end responsif\n5. Perencanaan kampanye media sosial & iklan peluncuran",
    "process_en": "1. Market research & regional sport positioning\n2. Logo exploration & modular design system\n3. Wireframing & interactive UI prototypes\n4. Responsive front-end web development\n5. Social launch campaign & Meta Ads rollout",
    "solution_id": "Sistem identitas visual terpadu dari media cetak, seragam staf, papan lapangan, hingga website reservasi mobile-first yang sangat responsif.",
    "solution_en": "An integrated visual identity encompassing physical signage, staff apparel, and a high-performance mobile-first booking experience.",
    "result_id": "Identitas visual diterapkan di seluruh fasilitas, website berhasil melayani ribuan kunjungan pemesanan, dan akun media sosial menjaring komunitas aktif.",
    "result_en": "Brand identity rolled out across all physical and digital touchpoints, driving high engagement and solid community adoption.",
    "key_takeaways_id": "Penyelarasan yang konsisten antara pengalaman fisik di lapangan dan pengalaman digital di layar meningkatkan loyalitas pengguna secara signifikan.",
    "key_takeaways_en": "Consistent alignment between physical court atmosphere and digital touchpoints significantly boosts brand loyalty and engagement.",
    "cover_image": "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1600&q=80",
    "thumbnail_image": "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80",
    "accent_color": "#2563EB",
    "featured": true,
    "published": true,
    "status": "published",
    "sort_order": 1,
    "gallery": [
      {
        "id": "g-1",
        "url": "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1600&q=80",
        "caption_id": "Tampilan visual utama & signage Kalasan Padel Court",
        "caption_en": "Primary visual execution & on-court signage",
        "col_span": 3,
        "sort_order": 1
      },
      {
        "id": "g-2",
        "url": "https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?auto=format&fit=crop&w=1000&q=80",
        "caption_id": "Aplikasi sistem identitas pada merchandise & apparel",
        "caption_en": "Identity system applied to merchandise & apparel",
        "col_span": 1,
        "sort_order": 2
      },
      {
        "id": "g-3",
        "url": "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=1000&q=80",
        "caption_id": "Suasana pertandingan & pencahayaan malam hari",
        "caption_en": "Night court lighting & community match ambiance",
        "col_span": 2,
        "sort_order": 3
      }
    ],
    "metrics": [],
    "created_at": "2024-03-15T00:00:00Z",
    "updated_at": "2024-03-15T00:00:00Z"
  },
  {
    "id": "proj-2",
    "slug": "paceklik-culture-fest",
    "title_id": "Paceklik Culture Fest",
    "title_en": "Paceklik Culture Fest",
    "short_description_id": "Direksi kreatif, sistem tipografi vernacular, dan materi promosi terpadu untuk festival seni & tradisi lokal.",
    "short_description_en": "Creative direction, vernacular typography system, and promotional campaign for a heritage arts festival.",
    "client": "Paceklik Art Collective",
    "year": "2023",
    "category_id": "cat-4",
    "category_name": "Desain Grafis & Kampanye",
    "role_id": "Lead Visual Designer",
    "role_en": "Lead Visual Designer",
    "services": [
      "Poster Art",
      "Editorial Layout",
      "Event Branding",
      "Social Assets"
    ],
    "tools": [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "CorelDRAW"
    ],
    "overview_id": "Festival budaya tahunan yang mengangkat refleksi kearifan lokal melalui pertunjukan teater, pameran kriya, dan musik tradisi. Desain merayakan estetika cetak manual dan tipografi kayu tempo dulu dengan sentuhan kontemporer.",
    "overview_en": "An annual cultural celebration reflecting traditional wisdom through theatrical performances, craft exhibitions, and music. The visual language honors vintage woodcut printmaking with a modern layout sensibility.",
    "challenge_id": "Mengemas warisan tradisi agar tetap relevan dan menarik bagi generasi muda tanpa menghilangkan kesakralan nilai-nilai budaya yang diusung.",
    "challenge_en": "Packaging cultural heritage in a way that resonates with youth culture without diluting the authenticity and depth of traditional values.",
    "strategy_id": "Eksplorasi ilustrasi linocut buatan tangan yang didigitalkan dengan palet warna tanah (terracotta & arang) yang hangat dan organik.",
    "strategy_en": "Digitized handcrafted linocut illustrations paired with an earthy, organic palette of terracotta and charcoal tones.",
    "cover_image": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80",
    "thumbnail_image": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    "accent_color": "#DC2626",
    "featured": true,
    "published": true,
    "status": "published",
    "sort_order": 2,
    "gallery": [
      {
        "id": "g-21",
        "url": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80",
        "caption_id": "Poster resmi dan buku panduan acara",
        "caption_en": "Official poster art and festival program guide",
        "col_span": 3,
        "sort_order": 1
      },
      {
        "id": "g-22",
        "url": "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80",
        "caption_id": "Dokumentasi panggung utama & instalasi pencahayaan",
        "caption_en": "Main stage documentation & lighting installation",
        "col_span": 2,
        "sort_order": 2
      },
      {
        "id": "g-23",
        "url": "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1000&q=80",
        "caption_id": "Katalog pameran seni & tiket festival",
        "caption_en": "Art exhibition catalogue & wristband passes",
        "col_span": 1,
        "sort_order": 3
      }
    ],
    "metrics": [],
    "created_at": "2023-10-10T00:00:00Z",
    "updated_at": "2023-10-10T00:00:00Z"
  },
  {
    "id": "proj-3",
    "slug": "honestly-parfum",
    "title_id": "Honestly Parfum",
    "title_en": "Honestly Parfum",
    "short_description_id": "Branding parfum artisanal, desain kemasan minimalis bertekstur, dan etalase digital e-commerce.",
    "short_description_en": "Artisanal fragrance branding, tactile minimalist packaging, and modern digital e-commerce presence.",
    "client": "Honestly Fragrance House",
    "year": "2023",
    "category_id": "cat-1",
    "category_name": "Branding & Identity",
    "role_id": "Brand & Packaging Designer",
    "role_en": "Brand & Packaging Designer",
    "services": [
      "Packaging Design",
      "Bottle Labeling",
      "Art Direction",
      "UI Mockups"
    ],
    "tools": [
      "Figma",
      "Adobe Photoshop",
      "Adobe Dimension"
    ],
    "overview_id": "Honestly Parfum menghadirkan wewangian dengan formulasi bersih dan transparansi komposisi bahan. Identitas visual mengekspresikan kemurnian, keanggunan tanpa pretensi, serta kualitas sensorial melalui tipografi bersahaja dan ruang kosong yang luas.",
    "overview_en": "Honestly Parfum crafts clean-formulated fragrances with ingredient transparency. The visual identity channels purity, understated elegance, and sensorial luxury through serene typography and ample whitespace.",
    "challenge_id": "Membedakan brand dari pasar parfum massal yang cenderung ramai dan berlebihan dalam klaim visual.",
    "challenge_en": "Differentiating the product from saturated mass fragrance markets characterized by loud, decorative cliches.",
    "strategy_id": "Pendekatan editorial monokromatik dengan sentuhan kertas bertekstur, emboss timbul, dan tata letak informasi formula yang terstruktur rapi.",
    "strategy_en": "An editorial monochromatic direction with tactile textured papers, blind embossing, and clean ingredient data architecture.",
    "cover_image": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1600&q=80",
    "thumbnail_image": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
    "accent_color": "#4B5563",
    "featured": true,
    "published": true,
    "status": "published",
    "sort_order": 3,
    "gallery": [
      {
        "id": "g-31",
        "url": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1600&q=80",
        "caption_id": "Desain botol kaca dan label bertekstur",
        "caption_en": "Glass bottle styling & tactile paper label",
        "col_span": 3,
        "sort_order": 1
      },
      {
        "id": "g-32",
        "url": "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1000&q=80",
        "caption_id": "Kotak kemasan luar dengan foil finishing",
        "caption_en": "Outer gift box with subtle foil detailing",
        "col_span": 1,
        "sort_order": 2
      },
      {
        "id": "g-33",
        "url": "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=1000&q=80",
        "caption_id": "Arahan seni fotografi produk untuk e-commerce",
        "caption_en": "Product photography art direction for e-commerce",
        "col_span": 2,
        "sort_order": 3
      }
    ],
    "metrics": [],
    "created_at": "2023-08-20T00:00:00Z",
    "updated_at": "2023-08-20T00:00:00Z"
  },
  {
    "id": "proj-4",
    "slug": "srinten-festival",
    "title_id": "Srinten Festival",
    "title_en": "Srinten Festival",
    "short_description_id": "Identitas visual acara, media publikasi cetak & digital, serta konten sosial untuk perayaan alam dan komunitas lereng gunung.",
    "short_description_en": "Event visual identity, print/digital collaterals, and social media engagement for a mountain valley festival.",
    "client": "Srinten Community Initiative",
    "year": "2023",
    "category_id": "cat-4",
    "category_name": "Desain Grafis & Kampanye",
    "role_id": "Visual & Media Designer",
    "role_en": "Visual & Media Designer",
    "services": [
      "Visual System",
      "Billboard & Signage",
      "Social Video Templates"
    ],
    "tools": [
      "Adobe Illustrator",
      "Adobe Premiere Pro",
      "Canva Pro"
    ],
    "overview_id": "Festival komunitas tahunan yang memadukan keindahan lanskap pegunungan, agrowisata kopi, dan pentas musik akustik. Desain visual menginterpretasikan kontur bukit dan kabut pagi dalam palet warna hijau lumut dan kabut hangat.",
    "overview_en": "A mountain community gathering celebrating agricultural heritage, specialty coffee, and acoustic folk performances. The visual identity abstracts topological contour lines in soothing moss and misty morning hues.",
    "cover_image": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1600&q=80",
    "thumbnail_image": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80",
    "accent_color": "#059669",
    "featured": true,
    "published": true,
    "status": "published",
    "sort_order": 4,
    "gallery": [
      {
        "id": "g-41",
        "url": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1600&q=80",
        "caption_id": "Visual promosi utama festival pegunungan",
        "caption_en": "Key visual campaign artwork for the highland festival",
        "col_span": 3,
        "sort_order": 1
      }
    ],
    "metrics": [],
    "created_at": "2023-06-12T00:00:00Z",
    "updated_at": "2023-06-12T00:00:00Z"
  },
  {
    "id": "proj-5",
    "slug": "seni-agawe-santosa",
    "title_id": "Seni Agawe Santosa",
    "title_en": "Seni Agawe Santosa",
    "short_description_id": "Desain katalog pameran seni rupa, sistem tipografi dwibahasa, dan dokumentasi visual instalasi galeri.",
    "short_description_en": "Fine art exhibition catalogue design, bilingual typography system, and gallery installation documentation.",
    "client": "Santosa Art Space",
    "year": "2022",
    "category_id": "cat-4",
    "category_name": "Desain Grafis & Kampanye",
    "role_id": "Editorial Designer",
    "role_en": "Editorial Designer",
    "services": [
      "Editorial Design",
      "Book Layout",
      "Typography Curation",
      "Exhibition Signage"
    ],
    "tools": [
      "Adobe InDesign",
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    "overview_id": "Pameran seni kontemporer yang mengeksplorasi ketahanan sosial dan harmoni kultural. Buku katalog dirancang dengan presisi grid Swiss dan tipografi berbobot ganda untuk kenyamanan membaca esai kuratorial yang panjang.",
    "overview_en": "A contemporary visual arts showcase examining cultural resilience and community solidarity. The companion hardcover catalog employs Swiss grid discipline and dual-weight typefaces for long-form essays.",
    "cover_image": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1600&q=80",
    "thumbnail_image": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    "accent_color": "#7C3AED",
    "featured": false,
    "published": true,
    "status": "published",
    "sort_order": 5,
    "gallery": [
      {
        "id": "g-51",
        "url": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1600&q=80",
        "caption_id": "Tata letak halaman editorial katalog",
        "caption_en": "Exhibition catalogue spread layouts and typographic rhythm",
        "col_span": 3,
        "sort_order": 1
      }
    ],
    "metrics": [],
    "created_at": "2022-11-05T00:00:00Z",
    "updated_at": "2022-11-05T00:00:00Z"
  }
];

export const initialServices: ServiceItem[] = [
  {
    "id": "srv-1",
    "group_id": "graphic-brand",
    "title_id": "Graphic & Brand Design",
    "title_en": "Graphic & Brand Design",
    "description_id": "Membangun identitas visual yang khas dan berkesan, dari logo hingga sistem desain yang konsisten di setiap media.",
    "description_en": "Crafting distinct, memorable brand identities from logos to cohesive multi-touchpoint design systems.",
    "items_id": [
      "Identitas Brand & Logo",
      "Desain Media Sosial & Feed",
      "Materi Kreatif Kampanye",
      "Desain Kemasan & Label",
      "Desain Iklan & Promosi",
      "Tata Letak Editorial & Buku"
    ],
    "items_en": [
      "Brand Identity & Guidelines",
      "Social Media & Feed Systems",
      "Campaign Creative Assets",
      "Packaging & Product Labels",
      "Advertising & Promotional Collateral",
      "Editorial & Publication Layouts"
    ],
    "icon": "Palette",
    "sort_order": 1
  },
  {
    "id": "srv-2",
    "group_id": "digital-marketing",
    "title_id": "Digital Marketing",
    "title_en": "Digital Marketing",
    "description_id": "Mengembangkan strategi pemasaran digital berbasis data untuk memperluas jangkauan dan meningkatkan konversi.",
    "description_en": "Developing data-informed marketing strategies that expand organic reach and convert attention into results.",
    "items_id": [
      "Strategi Konten & Kalender Editorial",
      "Manajemen & Pemasaran Media Sosial",
      "Optimasi Iklan Meta (Facebook & IG Ads)",
      "Perencanaan & Eksekusi Kampanye",
      "Strategi Kreatif Pertumbuhan Brand"
    ],
    "items_en": [
      "Content Strategy & Editorial Calendars",
      "Social Media Management & Growth",
      "Meta Ads Optimization (FB & Instagram)",
      "Full-Funnel Campaign Planning",
      "Creative Growth Direction"
    ],
    "icon": "TrendingUp",
    "sort_order": 2
  },
  {
    "id": "srv-3",
    "group_id": "web-digital",
    "title_id": "Web & Digital",
    "title_en": "Web & Digital",
    "description_id": "Merancang dan membangun antarmuka web modern yang cepat, estetis, interaktif, dan mudah dikelola melalui CMS.",
    "description_en": "Designing and building high-performance, responsive websites with intuitive CMS workflows and smooth animations.",
    "items_id": [
      "Desain UI/UX & Prototipe Interaktif",
      "Website Portofolio & Personal Branding",
      "Website Company Profile",
      "Pengembangan Front-End (React, Tailwind)",
      "Integrasi CMS Kustom & Manajemen Konten"
    ],
    "items_en": [
      "UI/UX Design & Interactive Prototypes",
      "Portfolio & Personal Brand Websites",
      "Corporate Profile & Brand Websites",
      "Front-End Engineering (React, Tailwind)",
      "Custom CMS & Headless Content Workflows"
    ],
    "icon": "Layout",
    "sort_order": 3
  },
  {
    "id": "srv-4",
    "group_id": "content",
    "title_id": "Content & Media",
    "title_en": "Content & Media",
    "description_id": "Menciptakan aset visual berkualitas tinggi untuk menceritakan kisah brand melalui foto, video, dan multimedia.",
    "description_en": "Creating high-impact visual assets that tell compelling brand stories through photography and video.",
    "items_id": [
      "Fotografi Produk & Lifestyle",
      "Video Editing & Motion Reels",
      "Konten Video Pendek (Reels & TikTok)",
      "Dokumentasi Acara & Festival",
      "Kurasi Aset Visual"
    ],
    "items_en": [
      "Product & Lifestyle Photography",
      "Video Editing & Motion Reels",
      "Short-Form Video (Reels & TikTok)",
      "Event & Festival Documentation",
      "Visual Asset Art Direction"
    ],
    "icon": "Video",
    "sort_order": 4
  }
];

export const initialExperiences: ExperienceItem[] = [
  {
    "id": "exp-1",
    "company": "Freelance & Creative Consultant",
    "position_id": "Senior Digital Creative & Web Designer",
    "position_en": "Senior Digital Creative & Web Designer",
    "period": "2022 — Sekarang",
    "location": "Yogyakarta / Remote",
    "description_id": "Memimpin proyek perancangan identitas brand, strategi digital marketing, dan pembuatan website kustom untuk klien lokal dan regional di berbagai industri.",
    "description_en": "Leading brand identity initiatives, digital marketing strategies, and custom website developments for regional businesses and lifestyle brands.",
    "highlights_id": [
      "Mengembangkan 20+ identitas brand terpadu",
      "Merancang antarmuka website berbasis React & Tailwind",
      "Mengelola kampanye iklan Meta dengan ROAS positif"
    ],
    "highlights_en": [
      "Developed 20+ unified brand identities from scratch",
      "Engineered modern web interfaces using React & Tailwind",
      "Managed Meta ad campaigns delivering consistent positive ROAS"
    ],
    "current": true,
    "sort_order": 1
  },
  {
    "id": "exp-2",
    "company": "Creative Studio / Agency",
    "position_id": "Graphic Designer & Digital Marketer",
    "position_en": "Graphic Designer & Digital Marketer",
    "period": "2020 — 2022",
    "location": "Yogyakarta",
    "description_id": "Bertanggung jawab atas materi kreatif kampanye klien, desain kemasan produk, dan produksi konten visual media sosial secara berkala.",
    "description_en": "Responsible for key client campaign art direction, packaging design systems, and ongoing social media asset production.",
    "highlights_id": [
      "Mendesain kemasan untuk 10+ lini produk retail",
      "Meningkatkan engagement media sosial klien rata-rata 65%"
    ],
    "highlights_en": [
      "Designed packaging systems for 10+ retail consumer lines",
      "Boosted client social engagement by an average of 65%"
    ],
    "current": false,
    "sort_order": 2
  },
  {
    "id": "exp-3",
    "company": "Media & Event Production",
    "position_id": "Visual Content Creator & Junior Designer",
    "position_en": "Visual Content Creator & Junior Designer",
    "period": "2019 — 2020",
    "location": "Yogyakarta",
    "description_id": "Membuat aset grafis promosi, dokumentasi visual acara, serta editing video materi publikasi festival seni dan budaya.",
    "description_en": "Produced promotional graphic collateral, event photography documentation, and video edits for cultural showcases.",
    "current": false,
    "sort_order": 3
  }
];

export const initialEducation: EducationItem[] = [
  {
    "id": "edu-1",
    "institution": "Universitas di Yogyakarta",
    "degree_id": "Sarjana (S1)",
    "degree_en": "Bachelor's Degree",
    "field_id": "Desain Komunikasi Visual / Ilmu Komunikasi",
    "field_en": "Visual Communication Design / Communications",
    "period": "2015 — 2019",
    "location": "Yogyakarta",
    "sort_order": 1
  }
];

export const initialSkillCapabilities: SkillCapability[] = [
  {
    "id": "sk-1",
    "name_id": "Identitas Brand & Panduan Gaya",
    "name_en": "Brand Identity & Guidelines",
    "category": "Design",
    "proficiency": 95,
    "sort_order": 1
  },
  {
    "id": "sk-2",
    "name_id": "Desain Grafis & Tipografi",
    "name_en": "Graphic Design & Typography",
    "category": "Design",
    "proficiency": 92,
    "sort_order": 2
  },
  {
    "id": "sk-3",
    "name_id": "Desain UI/UX & Wireframing",
    "name_en": "UI/UX Design & Wireframing",
    "category": "Digital & Web",
    "proficiency": 88,
    "sort_order": 3
  },
  {
    "id": "sk-4",
    "name_id": "Pengembangan Web Front-End",
    "name_en": "Front-End Web Development",
    "category": "Digital & Web",
    "proficiency": 85,
    "sort_order": 4
  },
  {
    "id": "sk-5",
    "name_id": "Strategi Konten & Social Media",
    "name_en": "Content Strategy & Social Media",
    "category": "Marketing",
    "proficiency": 90,
    "sort_order": 5
  },
  {
    "id": "sk-6",
    "name_id": "Iklan Berbayar (Meta Ads)",
    "name_en": "Paid Advertising (Meta Ads)",
    "category": "Marketing",
    "proficiency": 84,
    "sort_order": 6
  },
  {
    "id": "sk-7",
    "name_id": "Desain Kemasan & Cetak",
    "name_en": "Packaging & Print Production",
    "category": "Design",
    "proficiency": 86,
    "sort_order": 7
  },
  {
    "id": "sk-8",
    "name_id": "Direksi Kreatif & Seni",
    "name_en": "Creative & Art Direction",
    "category": "Strategy",
    "proficiency": 90,
    "sort_order": 8
  },
  {
    "id": "sk-9",
    "name_id": "Penyuntingan Video & Reels",
    "name_en": "Video Editing & Motion Reels",
    "category": "Content",
    "proficiency": 82,
    "sort_order": 9
  }
];

export const initialSkillTools: SkillTool[] = [
  {
    "id": "tl-1",
    "name": "Adobe Photoshop",
    "category": "Design",
    "sort_order": 1
  },
  {
    "id": "tl-2",
    "name": "Adobe Illustrator",
    "category": "Design",
    "sort_order": 2
  },
  {
    "id": "tl-3",
    "name": "Figma",
    "category": "Design",
    "sort_order": 3
  },
  {
    "id": "tl-4",
    "name": "CorelDRAW",
    "category": "Design",
    "sort_order": 4
  },
  {
    "id": "tl-5",
    "name": "Adobe InDesign",
    "category": "Design",
    "sort_order": 5
  },
  {
    "id": "tl-6",
    "name": "Adobe Premiere Pro",
    "category": "Motion & Video",
    "sort_order": 6
  },
  {
    "id": "tl-7",
    "name": "CapCut",
    "category": "Motion & Video",
    "sort_order": 7
  },
  {
    "id": "tl-8",
    "name": "React / TypeScript",
    "category": "Development",
    "sort_order": 8
  },
  {
    "id": "tl-9",
    "name": "Tailwind CSS",
    "category": "Development",
    "sort_order": 9
  },
  {
    "id": "tl-10",
    "name": "Canva Pro",
    "category": "Design",
    "sort_order": 10
  },
  {
    "id": "tl-11",
    "name": "Meta Ads Manager",
    "category": "Marketing & Analytics",
    "sort_order": 11
  },
  {
    "id": "tl-12",
    "name": "Supabase / Headless CMS",
    "category": "Development",
    "sort_order": 12
  }
];

export const initialClients: ClientItem[] = [];

export const initialTestimonials: TestimonialItem[] = [];

export const initialMessages: ContactMessage[] = [];

export const initialMedia: MediaAsset[] = [];

