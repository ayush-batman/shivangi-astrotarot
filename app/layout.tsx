import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shivangi Rai | Vedic Astrologer & Tarot Reader",
  description: "Get accurate Vedic astrology consultations and intuitive tarot readings with Shivangi Rai. 8+ years experience. Kundli analysis, marriage matchmaking, gemstone recommendations.",
  keywords: "tarot reader, vedic astrology, kundli, marriage matchmaking, gemstones, horoscope, astrologer india",
  openGraph: {
    title: "Shivangi Rai | Vedic Astrologer & Tarot Reader",
    description: "Accurate predictions powered by intuition and Vedic wisdom. Book your consultation today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body style={{ backgroundColor: "#FAF8F5", color: "#3D352F" }}>
        {children}
        {/* WhatsApp Floating Button */}
        <a
          href="https://wa.me/919599565834"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-button"
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 32 32" width="28" height="28" fill="white">
            <path d="M16 0C7.163 0 0 7.163 0 16c0 2.837.736 5.584 2.136 8.016L0 32l8.272-2.088A15.914 15.914 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm8.048 22.736c-.336.944-1.952 1.808-2.688 1.872-.736.064-1.424.336-4.8-1.008-4.064-1.616-6.656-5.84-6.848-6.112-.192-.272-1.568-2.08-1.568-3.968s.992-2.816 1.344-3.2c.352-.384.768-.48.96-.48s.384 0 .56.016c.176.016.416-.064.656.496.24.56.816 1.984.88 2.128.064.144.112.32.016.512s-.144.304-.288.464c-.144.16-.304.352-.432.48-.144.144-.288.288-.128.56.16.272.72 1.184 1.536 1.92 1.056.944 1.936 1.248 2.224 1.376.288.128.448.112.608-.064.16-.176.688-.8.864-1.072.176-.272.352-.224.608-.128.256.096 1.616.768 1.888.912.272.144.464.224.528.336.064.112.064.656-.272 1.312z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
