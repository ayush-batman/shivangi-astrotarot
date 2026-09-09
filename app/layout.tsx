import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Header, Footer } from "./components/site";
import "./globals.css";
import { BagProvider } from "./components/bag";
const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});
export const metadata: Metadata = {
  title: {
    default: "Shivangi Rai | Vedic Astrology & Tarot",
    template: "%s | Shivangi Rai",
  },
  description:
    "Personal Vedic astrology and tarot consultations with Shivangi Rai. Explore your questions and book a conversation on WhatsApp.",
  icons: { icon: "/logo.png" },
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={body.variable}>
        <BagProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </BagProvider>
      </body>
    </html>
  );
}
