export type Lang = "id" | "en";

export const navIds = ["home", "about", "projects", "contact"] as const;
export const FULL_NAME = "Praditya Rizky Permana";
export const GITHUB_URL = "https://github.com/adttmn";
export const EMAIL_URL = "mailto:adttmn@gmail.com";

export type ProjectItem = {
  number: string;
  image: string;
  images: string[];
  video?: string;
  repo: string;
  stack: string[];
};

export const projects: ProjectItem[] = [
  {
    number: "01",
    image: "/Coffeeshop-demo-poster.webp",
    images: [],
    video: "/karsa-coffee-demo-v7.mp4",
    repo: GITHUB_URL,
    stack: ["Laravel", "Vue 3", "MySQL", "Tailwind CSS"],
  },
  {
    number: "02",
    image: "/Grosir-demo-poster.webp",
    images: [],
    video: "/demo-toko-grosir-berkah-jaya-v4.mp4",
    repo: GITHUB_URL,
    stack: ["Laravel", "Vue 3", "MySQL"],
  },
  {
    number: "03",
    image: "/Sparepart.webp",
    images: ["/Sparepart.webp", "/Sparepart-2.webp"],
    repo: GITHUB_URL,
    stack: ["Laravel", "Vue 3", "MySQL"],
  },
  {
    number: "04",
    image: "/Distributor.webp",
    images: ["/Distributor.webp", "/Distributor-2.webp"],
    repo: GITHUB_URL,
    stack: ["Laravel", "Inertia.js", "Vue 3", "MySQL"],
  },
];

export const copy = {
  id: {
    skipToContent: "Lewati ke konten",
    openProject: "Buka proyek",
    closeProject: "Tutup proyek",
    viewCode: "Lihat GitHub",
    viewPreview: "Lihat preview",
    watchDemo: "Tonton demo",
    fullPreview: "Layar penuh",
    closePreview: "Tutup preview",
    prevImage: "Foto sebelumnya",
    nextImage: "Foto berikutnya",
    themeLight: "Ganti ke tema terang",
    themeDark: "Ganti ke tema gelap",
    hello: "Halo, Saya",
    heroDescription:
      "Mahasiswa S1 Rekayasa Perangkat Lunak di Universitas Bina Sarana Informatika. Fokus utama saya adalah merancang arsitektur database dan membangun aplikasi web end-to-end untuk menjawab kebutuhan operasional bisnis secara nyata.",
    seeProjects: "Lihat proyek saya",
    emailMe: "Email saya",
    lanyardAlt:
      "Kartu identitas Praditya Rizky Permana, Full-Stack Web Developer.",
    lanyardHint: "Tarik atau klik kartunya",
    aboutKicker: "Tentang Saya",
    aboutLead:
      "Berangkat dari latar belakang Rekayasa Perangkat Lunak di Universitas Bina Sarana Informatika, saya melihat teknologi dari sisi paling praktisnya: bagaimana sebuah sistem benar-benar dipakai oleh tim di lapangan untuk memangkas pekerjaan manual dan meminimalkan kesalahan pencatatan.",
    aboutStatement:
      "Bagi saya, software development bukan sekadar menulis baris kode, melainkan memahami kebutuhan di lapangan dan menerjemahkan alur bisnis yang kompleks menjadi solusi digital yang efektif, terstruktur, dan mudah digunakan.",
    aboutDetail:
      "Fokus tersebut saya wujudkan melalui berbagai proyek sistem operasional, mulai dari POS coffee shop, manajemen inventory (grosir, material, dan spare part), hingga ERP Distributor. Di setiap proyek, saya terlibat penuh mulai dari memetakan alur bisnis, merancang struktur database yang akurat, sampai membangun aplikasi web end-to-end yang siap digunakan.",
    aboutInvite: "Tertarik berdiskusi soal sistem atau kolaborasi proyek?",
    contactMe: "Hubungi saya",
    projectsKicker: "Karya pilihan",
    projectsTitleA: "Proyek yang dibangun",
    projectsTitleB: "untuk operasional harian.",
    projectsAside:
      "POS coffee shop, inventory grosir dan sparepart, serta ERP distributor — semuanya sistem yang benar-benar berjalan.",
    contactKicker: "Hubungi saya",
    contactTitleA: "Ubah alur kerja yang rumit",
    contactTitleB: "jadi sistem yang terstruktur.",
    contactBody:
      "Dari operasional harian hingga aplikasi internal, mari diskusikan sistem yang paling pas untuk kebutuhan bisnis Anda.",
    emailDesc: "Untuk diskusi proyek, kolaborasi, atau pertanyaan.",
    githubDesc: "Lihat kode dan proyek yang sudah saya bangun.",
    footerBuilt: "Dibangun oleh",
    footerRights: "Seluruh hak cipta dilindungi.",
    footerTagline: "Sistem operasional yang rapi, dari ide sampai dipakai tim.",
    backToTop: "Ke atas",
    nav: {
      home: "Beranda",
      about: "Tentang",
      projects: "Proyek",
      contact: "Kontak",
    },
    projectsMeta: [
      {
        name: "POS Coffee Shop",
        category: "Point of Sale",
        description:
          "Mempercepat pencatatan pesanan kasir dan rekap penjualan harian kedai kopi secara real-time, lengkap dengan manajemen menu dan laporan keuangan otomatis.",
        status: "Selesai",
      },
      {
        name: "Management Inventory Grosir & POS",
        category: "Grosir & Retail",
        description:
          "Mengintegrasikan transaksi kasir grosir dengan kontrol mutasi stok dan pembelian barang sehingga selisih pencatatan gudang dapat diminimalkan.",
        status: "Selesai",
      },
      {
        name: "Inventory Stok Sparepart",
        category: "Manajemen Inventaris",
        description:
          "Mempermudah pelacakan ribuan SKU suku cadang, riwayat barang masuk-keluar, serta pemantauan stok menipis untuk operasional toko harian.",
        status: "Selesai",
      },
      {
        name: "Sistem ERP Distributor",
        category: "Manajemen Bisnis",
        description:
          "Menyatukan alur pengadaan barang, inventaris gudang, penjualan tunai, hingga pengiriman distributor dalam satu platform terpusat.",
        status: "Selesai",
      },
    ],
  },
  en: {
    skipToContent: "Skip to content",
    openProject: "Open project",
    closeProject: "Close project",
    viewCode: "View on GitHub",
    viewPreview: "View preview",
    watchDemo: "Watch demo",
    fullPreview: "Full preview",
    closePreview: "Close preview",
    prevImage: "Previous image",
    nextImage: "Next image",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    hello: "Hi, I am",
    heroDescription:
      "I am an undergraduate Software Engineering student at Universitas Bina Sarana Informatika. My main focus is architecting databases and building end-to-end web applications to support real-world business operations.",
    seeProjects: "See my projects",
    emailMe: "Email me",
    lanyardAlt: "Praditya Rizky Permana's ID card, Full-Stack Web Developer.",
    lanyardHint: "Drag or click the card",
    aboutKicker: "About Me",
    aboutLead:
      "Coming from a Software Engineering background at Universitas Bina Sarana Informatika, I approach technology from its most practical side: how a system is actually used on the ground to cut manual work and reduce operational errors.",
    aboutStatement:
      "To me, software development goes beyond writing code—it’s about understanding real-world workflows and translating complex business processes into structured, effective, and user-friendly digital solutions.",
    aboutDetail:
      "I’ve applied this mindset across real operational systems, including Coffee Shop POS, Inventory Management (wholesale, hardware, and spare parts), and Distributor ERP. In every project, I handle the full lifecycle—from business workflow analysis and database architecture to end-to-end web development.",
    aboutInvite:
      "Interested in discussing systems or collaborating on a project?",
    contactMe: "Contact me",
    projectsKicker: "Selected work",
    projectsTitleA: "Projects built",
    projectsTitleB: "for daily operations.",
    projectsAside:
      "A coffee shop POS, wholesale and sparepart inventory, and a distributor ERP — all working systems.",
    contactKicker: "Get in touch",
    contactTitleA: "Turn messy workflows into",
    contactTitleB: "structured systems.",
    contactBody:
      "From daily operations to custom internal tools, let's discuss how to streamline the way your business runs.",
    emailDesc: "For project discussions, collaboration, or questions.",
    githubDesc: "Browse the code and projects I have built.",
    footerBuilt: "Built by",
    footerRights: "All rights reserved.",
    footerTagline: "Practical systems, from idea to everyday use.",
    backToTop: "Back to top",
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      contact: "Contact",
    },
    projectsMeta: [
      {
        name: "Coffee Shop POS",
        category: "Point of Sale",
        description:
          "Speeds up daily coffee shop order processing and real-time sales tracking, complete with menu management and automated financial reports.",
        status: "Completed",
      },
      {
        name: "Wholesale Inventory",
        category: "Inventory & POS",
        description:
          "Integrates wholesale cashier transactions with stock movement and purchasing controls to minimize warehouse inventory discrepancies.",
        status: "Completed",
      },
      {
        name: "Sparepart Inventory",
        category: "Inventory Management",
        description:
          "Simplifies tracking thousands of spare part SKUs, inbound-outbound stock history, and low-stock monitoring for daily store operations.",
        status: "Completed",
      },
      {
        name: "Distributor ERP",
        category: "Business Management",
        description:
          "Unifies procurement, warehouse inventory, cash sales, and distributor delivery workflows into a single centralized platform.",
        status: "Completed",
      },
    ],
  },
};
