import type { Metadata } from "next";
import { ThemeProvider } from "./theme-provider";
import { LoadingScreen } from "./loading-screen";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adttmn.pages.dev";
const title = "Praditya Rizky Permana — Full-Stack Web Developer";
const description =
  "Portofolio Praditya Rizky Permana, Full-Stack Web Developer. Membangun sistem operasional end-to-end: POS coffee shop, inventory grosir dan sparepart, serta ERP distributor dengan Laravel, Vue, dan MySQL.";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Praditya Rizky Permana",
  url: siteUrl,
  jobTitle: "Full-Stack Web Developer",
  description,
  email: "mailto:adttmn@gmail.com",
  sameAs: ["https://github.com/adttmn"],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Bina Sarana Informatika",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "Praditya Rizky Permana",
    title,
    description,
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Praditya Rizky Permana — Full-Stack Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" data-lang="id" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: light)"
          content="#fafafa"
        />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: dark)"
          content="#0a0a0a"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>
          <LoadingScreen />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
