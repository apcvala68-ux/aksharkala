import type { Metadata } from "next";
import {
  Playfair_Display,
  Montserrat,
  Inter,
  Anton,
  Cormorant_Garamond,
  Noto_Sans_Tamil,
  Noto_Sans_Telugu,
  Noto_Sans_Kannada,
  Noto_Sans_Malayalam,
} from "next/font/google";
import "./globals.css";
import SiteLayout from "@/components/SiteLayout";
import SmoothScroll from "@/components/SmoothScroll";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair-display",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-montserrat",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  display: "swap",
  variable: "--font-inter",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-anton",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["italic"],
  display: "swap",
  variable: "--font-cormorant",
});

// Script faces for the multilingual greeting line only — never preload them.
const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400"],
  display: "swap",
  preload: false,
  variable: "--font-noto-tamil",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  weight: ["400"],
  display: "swap",
  preload: false,
  variable: "--font-noto-telugu",
});

const notoKannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  weight: ["400"],
  display: "swap",
  preload: false,
  variable: "--font-noto-kannada",
});

const notoMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  weight: ["400"],
  display: "swap",
  preload: false,
  variable: "--font-noto-malayalam",
});

export const metadata: Metadata = {
  title: {
    default: "Aksharkala - Luxury Indian Textiles & Handcrafted Sarees",
    template: "%s | Aksharkala",
  },
  description:
    "Handcrafted Banarasi silk sarees, Kanjivaram, and luxury Indian textiles. B2B wholesale for global luxury houses. Pure silk, zari, and zardozi artistry from Varanasi.",
  keywords: [
    "Banarasi silk saree",
    "Kanjivaram saree",
    "Indian luxury textiles",
    "handwoven saree",
    "zari work",
    "B2B textile wholesale",
    "Indian bridal saree",
  ],
  metadataBase: new URL("https://aksharkala.in"),
  openGraph: {
    title: "Aksharkala - Luxury Indian Textiles & Handcrafted Sarees",
    description: "Handcrafted Banarasi silk sarees, Kanjivaram, and luxury Indian textiles. B2B wholesale for global luxury houses.",
    url: "https://aksharkala.in",
    siteName: "Aksharkala",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aksharkala - Luxury Indian Textiles & Handcrafted Sarees",
    description: "Handcrafted Banarasi silk sarees, Kanjivaram, and luxury Indian textiles. B2B wholesale for global luxury houses.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${montserrat.variable} ${inter.variable} ${anton.variable} ${cormorant.variable} ${notoTamil.variable} ${notoTelugu.variable} ${notoKannada.variable} ${notoMalayalam.variable}`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker.getRegistrations().then(function(registrations) {
                  for (var i = 0; i < registrations.length; i++) {
                    registrations[i].unregister();
                  }
                });
              }
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <SmoothScroll>
          <SiteLayout>{children}</SiteLayout>
        </SmoothScroll>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.addEventListener('DOMContentLoaded', function() {
                var observer = new IntersectionObserver(function(entries) {
                  entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                      var animatedElements = entry.target.querySelectorAll('.fade-in-up');
                      animatedElements.forEach(function(el) {
                        el.classList.add('is-visible');
                      });
                    }
                  });
                }, { threshold: 0.1 });

                document.querySelectorAll('.scroll-reveal').forEach(function(section) {
                  observer.observe(section);
                });

                setTimeout(function() {
                  document.querySelectorAll('.scroll-reveal').forEach(function(section) {
                    var rect = section.getBoundingClientRect();
                    if (rect.top < window.innerHeight) {
                      var animatedElements = section.querySelectorAll('.fade-in-up');
                      animatedElements.forEach(function(el) {
                        el.classList.add('is-visible');
                      });
                    }
                  });
                }, 100);
              });
            `,
          }}
        />
      </body>
    </html>
  );
}
