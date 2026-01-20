import Link from "next/link";

export const metadata = {
    title: "Services | Shivangi Rai - Vedic Astrologer & Tarot Reader",
    description: "Book Vedic astrology consultations, tarot readings, kundli analysis, marriage matchmaking, and gemstone recommendations with Shivangi Rai.",
};

export default function ServicesPage() {
    const astroServices = [
        { name: "Birth Chart (Kundli) Analysis", price: "₹2,500", time: "60 min" },
        { name: "Marriage Matchmaking (Guna Milan)", price: "₹1,500", time: "45 min" },
        { name: "Career & Finance Guidance", price: "₹1,500", time: "45 min" },
        { name: "Gemstone Recommendation", price: "₹2,000", time: "30 min" },
        { name: "Yearly Horoscope Reading", price: "₹3,000", time: "60 min" },
        { name: "Planetary Transit Analysis", price: "₹1,500", time: "30 min" },
    ];

    const tarotServices = [
        { name: "Love & Relationship Reading", price: "₹1,500", time: "45 min" },
        { name: "Career & Life Path Reading", price: "₹1,500", time: "45 min" },
        { name: "General Guidance Reading", price: "₹2,500", time: "60 min" },
        { name: "Yes/No Quick Clarity", price: "₹500", time: "15 min" },
        { name: "Twin Flame & Soulmate Reading", price: "₹2,000", time: "45 min" },
        { name: "Energy & Aura Reading", price: "₹1,500", time: "30 min" },
    ];

    return (
        <div className="min-h-screen" style={{ backgroundColor: "#FAF8F5" }}>
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50" style={{ backgroundColor: "rgba(250, 248, 245, 0.95)", backdropFilter: "blur(8px)" }}>
                <div className="container flex items-center justify-between h-16">
                    <Link href="/" className="text-xl" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#3D352F" }}>
                        Shivangi Rai
                    </Link>
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/" className="text-sm hover:opacity-70" style={{ color: "#6B5D52" }}>Home</Link>
                        <Link href="/services" className="text-sm" style={{ color: "#3D352F" }}>Services</Link>
                        <Link href="/about" className="text-sm hover:opacity-70" style={{ color: "#6B5D52" }}>About</Link>
                        <Link href="/book" className="btn text-sm py-2 px-5">Book Now</Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="pt-32 pb-16 text-center" style={{ backgroundColor: "#FAF8F5" }}>
                <div className="container">
                    <p className="text-sm tracking-[0.2em] uppercase mb-2" style={{ color: "#7A8B6E" }}>Offerings</p>
                    <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 400, color: "#3D352F" }}>
                        Services & Pricing
                    </h1>
                    <div className="divider"></div>
                    <p style={{ color: "#6B5D52" }}>All sessions conducted via video call, chat, or voice notes</p>
                </div>
            </section>

            {/* Astrology Services */}
            <section className="section pt-8" style={{ backgroundColor: "#FAF8F5" }}>
                <div className="container max-w-3xl">
                    <h2 className="text-2xl mb-8" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#3D352F" }}>
                        Vedic Astrology
                    </h2>
                    <div className="space-y-4">
                        {astroServices.map((s, i) => (
                            <div key={i} className="card flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                                <div>
                                    <h3 className="font-medium" style={{ color: "#3D352F" }}>{s.name}</h3>
                                    <p className="text-xs" style={{ color: "#6B5D52" }}>{s.time}</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="font-medium" style={{ color: "#7A8B6E" }}>{s.price}</span>
                                    <Link href="/book" className="btn text-sm py-2 px-4">Book</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tarot Services */}
            <section className="section" style={{ backgroundColor: "#FFFFFF" }}>
                <div className="container max-w-3xl">
                    <h2 className="text-2xl mb-8" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#3D352F" }}>
                        Tarot Readings
                    </h2>
                    <div className="space-y-4">
                        {tarotServices.map((s, i) => (
                            <div key={i} className="card flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                                <div>
                                    <h3 className="font-medium" style={{ color: "#3D352F" }}>{s.name}</h3>
                                    <p className="text-xs" style={{ color: "#6B5D52" }}>{s.time}</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="font-medium" style={{ color: "#7A8B6E" }}>{s.price}</span>
                                    <Link href="/book" className="btn text-sm py-2 px-4">Book</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gemstones */}
            <section className="section" style={{ backgroundColor: "#FAF8F5" }}>
                <div className="container max-w-2xl text-center">
                    <h2 className="text-2xl mb-4" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#3D352F" }}>
                        Energized Gemstones
                    </h2>
                    <p className="mb-6" style={{ color: "#6B5D52" }}>
                        Personalized gemstone recommendations based on your birth chart —
                        energetically charged through meditation for protection, healing, and growth.
                    </p>
                    <Link href="/book" className="btn-outline">Inquire About Gemstones</Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12" style={{ borderTop: "1px solid rgba(61,53,47,0.08)", backgroundColor: "#FAF8F5" }}>
                <div className="container text-center">
                    <p className="text-xs" style={{ color: "#6B5D52" }}>© 2025 Shivangi Rai</p>
                </div>
            </footer>
        </div>
    );
}
