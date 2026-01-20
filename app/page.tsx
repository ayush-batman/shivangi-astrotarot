import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50" style={{ backgroundColor: "rgba(250, 248, 245, 0.95)", backdropFilter: "blur(8px)" }}>
        <div className="container flex items-center justify-between h-16">
          <Link href="/" className="text-xl" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#3D352F" }}>
            Shivangi Rai
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm hover:opacity-70 transition-opacity" style={{ color: "#6B5D52" }}>Home</Link>
            <Link href="/services" className="text-sm hover:opacity-70 transition-opacity" style={{ color: "#6B5D52" }}>Services</Link>
            <Link href="/about" className="text-sm hover:opacity-70 transition-opacity" style={{ color: "#6B5D52" }}>About</Link>
            <Link href="/book" className="btn text-sm py-2 px-5">Book Now</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center text-center pt-16" style={{ backgroundColor: "#FAF8F5" }}>
        <div className="container animate-fade-in">
          <p className="text-sm tracking-[0.2em] uppercase mb-6" style={{ color: "#7A8B6E" }}>
            Vedic Astrologer & Tarot Reader
          </p>
          <h1 className="text-5xl md:text-7xl mb-6" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 400, color: "#3D352F" }}>
            Shivangi Rai
          </h1>
          <p className="text-lg max-w-xl mx-auto mb-10 leading-relaxed" style={{ color: "#6B5D52" }}>
            Predictions guided by intuition, powered by Vedic wisdom.
            Find clarity, direction, and comfort through personalized readings.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/book" className="btn">Book Your Consultation</Link>
            <Link href="/services" className="btn-outline">Explore Services</Link>
          </div>
          <p className="text-xs mt-8" style={{ color: "#6B5D52" }}>
            8+ Years Experience • 10,000+ Followers • Clients Worldwide
          </p>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.2em] uppercase mb-2" style={{ color: "#7A8B6E" }}>What I Offer</p>
            <h2 className="text-3xl md:text-4xl" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 400, color: "#3D352F" }}>
              Astrology & Tarot Services
            </h2>
            <div className="divider"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Astrology */}
            <div className="card">
              <h3 className="text-2xl mb-4" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#3D352F" }}>
                Vedic Astrology
              </h3>
              <ul className="space-y-2 text-sm" style={{ color: "#6B5D52" }}>
                <li>• Birth Chart (Kundli) Analysis</li>
                <li>• Marriage & Matchmaking (Guna Milan)</li>
                <li>• Career & Finance Guidance</li>
                <li>• Personalized Gemstone Recommendations</li>
                <li>• Yearly & Monthly Horoscope</li>
              </ul>
            </div>

            {/* Tarot */}
            <div className="card">
              <h3 className="text-2xl mb-4" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#3D352F" }}>
                Tarot Readings
              </h3>
              <ul className="space-y-2 text-sm" style={{ color: "#6B5D52" }}>
                <li>• Love, Career & Life Readings</li>
                <li>• Relationship & Connection Insights</li>
                <li>• Yes/No Quick Clarity</li>
                <li>• Twin Flame & Soulmate Readings</li>
                <li>• Energy & Aura Reading</li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-outline">View All Services & Pricing</Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section" style={{ backgroundColor: "#FAF8F5" }}>
        <div className="container max-w-3xl text-center">
          <p className="text-sm tracking-[0.2em] uppercase mb-2" style={{ color: "#7A8B6E" }}>My Journey</p>
          <h2 className="text-3xl md:text-4xl mb-6" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 400, color: "#3D352F" }}>
            From Engineer to Astrologer
          </h2>
          <p className="text-lg leading-relaxed mb-8" style={{ color: "#6B5D52" }}>
            My spiritual journey began 8 years ago — at a time when I was curious but skeptical about astrology and tarot.
            What started as simple curiosity slowly turned into a deep calling. Today, I help people find clarity,
            direction, and comfort through Vedic wisdom and intuitive guidance.
          </p>
          <Link href="/about" className="btn-outline">Read My Full Story</Link>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="container max-w-2xl text-center">
          <p className="text-sm tracking-[0.2em] uppercase mb-8" style={{ color: "#7A8B6E" }}>Client Stories</p>
          <blockquote className="text-xl md:text-2xl leading-relaxed mb-6" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#3D352F" }}>
            "Shivangi's reading was incredibly accurate. Her intuitive guidance helped me make a life-changing decision with complete confidence. Forever grateful."
          </blockquote>
          <p className="text-sm" style={{ color: "#6B5D52" }}>— Priya M., Mumbai</p>
        </div>
      </section>

      {/* CTA */}
      <section className="section text-center" style={{ backgroundColor: "#FAF8F5" }}>
        <div className="container">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 400, color: "#3D352F" }}>
            Ready for Clarity?
          </h2>
          <p className="mb-8 max-w-md mx-auto" style={{ color: "#6B5D52" }}>
            Book a personal consultation and discover what the universe has in store for you.
          </p>
          <Link href="/book" className="btn">Book Your Consultation</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12" style={{ borderTop: "1px solid rgba(61,53,47,0.08)", backgroundColor: "#FAF8F5" }}>
        <div className="container text-center">
          <p className="text-lg mb-2" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#3D352F" }}>Shivangi Rai</p>
          <p className="text-sm mb-4" style={{ color: "#6B5D52" }}>Vedic Astrologer & Tarot Reader</p>
          <div className="flex items-center justify-center gap-6 mb-4">
            <a href="https://wa.me/919599565834" target="_blank" className="text-sm hover:opacity-70" style={{ color: "#6B5D52" }}>WhatsApp</a>
            <a href="mailto:shivangiastro@gmail.com" className="text-sm hover:opacity-70" style={{ color: "#6B5D52" }}>Email</a>
            <a href="https://instagram.com/the_classictarot" target="_blank" className="text-sm hover:opacity-70" style={{ color: "#6B5D52" }}>Instagram</a>
          </div>
          <p className="text-xs" style={{ color: "#6B5D52" }}>© 2025 Shivangi Rai. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
