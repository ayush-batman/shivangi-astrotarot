import Link from "next/link";

export default function TestimonialsPage() {
    const testimonials = [
        {
            quote: "Shivangi's reading was incredibly accurate. She helped me see my relationship in a new light and gave me the courage to make a difficult decision. The clarity I received was life-changing.",
            name: "Priya M.",
            location: "Mumbai",
            service: "Love & Relationships",
            stars: 5
        },
        {
            quote: "I was skeptical at first, but Shivangi's gentle energy and insightful reading completely changed my perspective. She has a true gift. I've recommended her to all my friends.",
            name: "Ananya R.",
            location: "Delhi",
            service: "Life Path Reading",
            stars: 5
        },
        {
            quote: "The career reading came at exactly the right time. Shivangi helped me understand the energies around my job search and within weeks, I received an offer that aligned perfectly with what the cards showed.",
            name: "Rahul K.",
            location: "Bangalore",
            service: "Career & Finance",
            stars: 5
        },
        {
            quote: "I've had readings with many tarot readers, but Shivangi stands out. Her intuition is sharp, her delivery is compassionate, and she truly cares about her clients. A transformative experience.",
            name: "Meera S.",
            location: "Pune",
            service: "Monthly Forecast",
            stars: 5
        },
        {
            quote: "The past life reading was profound. It helped me understand patterns I'd been carrying for years. Shivangi guided me through the session with grace and wisdom. Highly recommend.",
            name: "Deepa N.",
            location: "Chennai",
            service: "Past Life Reading",
            stars: 5
        },
        {
            quote: "Quick, accurate, and exactly what I needed. The yes/no reading gave me the clarity to move forward with confidence. Thank you, Shivangi!",
            name: "Arjun P.",
            location: "Hyderabad",
            service: "Yes or No Reading",
            stars: 5
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a1625]/90 backdrop-blur-sm border-b border-[rgba(157,142,201,0.1)]">
                <div className="container flex items-center justify-between h-16">
                    <Link href="/" className="text-2xl font-semibold text-gold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        ✦ Shivangi
                    </Link>
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/" className="text-cream-dim hover:text-cream transition-colors">Home</Link>
                        <Link href="/services" className="text-cream-dim hover:text-cream transition-colors">Services</Link>
                        <Link href="/testimonials" className="text-cream transition-colors">Testimonials</Link>
                        <Link href="/about" className="text-cream-dim hover:text-cream transition-colors">About</Link>
                        <Link href="/book" className="btn-gold text-sm py-2 px-5">Book a Reading</Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="pt-32 pb-16 text-center">
                <div className="container">
                    <p className="text-lavender tracking-widest uppercase mb-2">Words of Trust</p>
                    <h1 className="text-5xl md:text-6xl text-cream mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Client Testimonials
                    </h1>
                    <div className="divider"></div>
                    <p className="text-cream-dim text-lg max-w-2xl mx-auto">
                        Hear from those who have found clarity, guidance, and transformation through our sessions.
                    </p>
                </div>
            </section>

            {/* Testimonials Grid */}
            <section className="section pt-8">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="card">
                                <div className="text-gold mb-4">
                                    {"★".repeat(testimonial.stars)}
                                </div>
                                <p className="text-cream italic mb-6 leading-relaxed text-lg">"{testimonial.quote}"</p>
                                <div className="flex items-center justify-between border-t border-[rgba(157,142,201,0.1)] pt-4">
                                    <div>
                                        <p className="text-cream font-medium">— {testimonial.name}</p>
                                        <p className="text-cream-dim text-sm">{testimonial.location}</p>
                                    </div>
                                    <span className="text-lavender text-sm">{testimonial.service}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section text-center bg-card">
                <div className="container">
                    <h2 className="text-3xl text-cream mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Ready to Write Your Story?
                    </h2>
                    <p className="text-cream-dim mb-8 max-w-xl mx-auto">
                        Join hundreds of clients who have found clarity and transformation through tarot.
                    </p>
                    <Link href="/book" className="btn-gold">Book Your Reading</Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-[rgba(157,142,201,0.1)]">
                <div className="container text-center">
                    <p className="text-xl text-gold mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>✦ Shivangi</p>
                    <p className="text-cream-dim text-xs">© 2025 Shivangi. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
