import Link from "next/link";

export const metadata = {
    title: "About | Shivangi Rai - Vedic Astrologer & Tarot Reader",
    description: "Learn about Shivangi Rai's journey from engineer to professional astrologer. 8+ years of experience, thousands of clients worldwide.",
};

export default function AboutPage() {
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
                        <Link href="/services" className="text-sm hover:opacity-70" style={{ color: "#6B5D52" }}>Services</Link>
                        <Link href="/about" className="text-sm" style={{ color: "#3D352F" }}>About</Link>
                        <Link href="/book" className="btn text-sm py-2 px-5">Book Now</Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="pt-32 pb-16 text-center" style={{ backgroundColor: "#FAF8F5" }}>
                <div className="container">
                    <p className="text-sm tracking-[0.2em] uppercase mb-2" style={{ color: "#7A8B6E" }}>My Story</p>
                    <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 400, color: "#3D352F" }}>
                        About Me
                    </h1>
                    <div className="divider"></div>
                </div>
            </section>

            {/* Bio */}
            <section className="section pt-8" style={{ backgroundColor: "#FAF8F5" }}>
                <div className="container max-w-2xl">
                    <div className="space-y-6 leading-relaxed" style={{ color: "#6B5D52" }}>
                        <p>
                            I am Shivangi, an engineer turned professional astrologer and tarot card reader.
                        </p>
                        <p>
                            My spiritual journey began 8 years ago — at a time when I was curious but also skeptical about astrology and tarot.
                            I never imagined myself in this field, but the universe had different plans for me.
                        </p>
                        <p>
                            What started as simple curiosity slowly turned into a deep calling. With time, study, and personal experiences,
                            I realized the accuracy, healing, and guidance these sciences hold. The more I learned, the more the divine pushed me forward.
                        </p>
                        <p>
                            Today, I stand here sharing my work, my intuition, and the wisdom the universe has guided me to —
                            helping people find clarity, direction, and comfort through Shivangi AstroTarot.
                        </p>
                    </div>
                </div>
            </section>

            {/* Expertise */}
            <section className="section" style={{ backgroundColor: "#FFFFFF" }}>
                <div className="container max-w-2xl">
                    <h2 className="text-2xl mb-8 text-center" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#3D352F" }}>
                        My Expertise
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6 text-sm" style={{ color: "#6B5D52" }}>
                        <div>
                            <h3 className="font-medium mb-2" style={{ color: "#3D352F" }}>I Help With</h3>
                            <ul className="space-y-1">
                                <li>• Love, Relationship & Marriage clarity</li>
                                <li>• Career direction & life decisions</li>
                                <li>• Matching energies for compatibility</li>
                                <li>• Gemstones for growth & healing</li>
                                <li>• Understanding energy & possibilities</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-medium mb-2" style={{ color: "#3D352F" }}>Tools I Use</h3>
                            <ul className="space-y-1">
                                <li>• Tarot & Oracle decks</li>
                                <li>• Vedic astrology software</li>
                                <li>• Meditation & intuitive practices</li>
                                <li>• Personalized energy integration</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Methodology */}
            <section className="section" style={{ backgroundColor: "#FAF8F5" }}>
                <div className="container max-w-2xl">
                    <h2 className="text-2xl mb-8 text-center" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#3D352F" }}>
                        My Approach
                    </h2>
                    <div className="space-y-4 text-sm" style={{ color: "#6B5D52" }}>
                        <p>
                            <strong style={{ color: "#3D352F" }}>For astrology:</strong> I require accurate birth details (date, time, place)
                            to prepare a precise Kundli. I analyze planetary placements, dashas, and transits before our session.
                        </p>
                        <p>
                            <strong style={{ color: "#3D352F" }}>For tarot:</strong> I request your date of birth and a clear photo.
                            This helps me integrate your energy with the cards — my unique method for deeper connection and accurate results.
                        </p>
                        <p>
                            My overall approach is compassionate, solution-oriented, and designed to give you clarity, direction, and actionable insights.
                        </p>
                    </div>
                </div>
            </section>

            {/* Achievements */}
            <section className="section" style={{ backgroundColor: "#FFFFFF" }}>
                <div className="container max-w-3xl">
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div>
                            <p className="text-3xl font-light mb-1" style={{ color: "#7A8B6E" }}>1000+</p>
                            <p className="text-sm" style={{ color: "#6B5D52" }}>Clients Served</p>
                        </div>
                        <div>
                            <p className="text-3xl font-light mb-1" style={{ color: "#7A8B6E" }}>10K+</p>
                            <p className="text-sm" style={{ color: "#6B5D52" }}>Instagram Followers</p>
                        </div>
                        <div>
                            <p className="text-3xl font-light mb-1" style={{ color: "#7A8B6E" }}>8+</p>
                            <p className="text-sm" style={{ color: "#6B5D52" }}>Years Experience</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section text-center" style={{ backgroundColor: "#FAF8F5" }}>
                <div className="container">
                    <h2 className="text-2xl mb-6" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 400, color: "#3D352F" }}>
                        Let's Connect
                    </h2>
                    <Link href="/book" className="btn">Book Your Consultation</Link>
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
