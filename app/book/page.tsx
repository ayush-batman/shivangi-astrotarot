"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";

declare global {
    interface Window {
        Razorpay: any;
    }
}

const services = [
    { name: "Kundli Analysis", price: 2500, category: "Astrology" },
    { name: "Marriage Matchmaking", price: 1500, category: "Astrology" },
    { name: "Career Guidance", price: 1500, category: "Astrology" },
    { name: "Gemstone Recommendation", price: 2000, category: "Astrology" },
    { name: "Love & Relationship Reading", price: 1500, category: "Tarot" },
    { name: "Career & Life Path Reading", price: 1500, category: "Tarot" },
    { name: "General Reading", price: 2500, category: "Tarot" },
    { name: "Yes/No Quick Clarity", price: 500, category: "Tarot" },
    { name: "Twin Flame & Soulmate Reading", price: 2000, category: "Tarot" },
];

export default function BookPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        birthDate: "",
        birthTime: "",
        birthPlace: "",
        message: "",
    });
    const [step, setStep] = useState<"form" | "payment" | "success">("form");
    const [loading, setLoading] = useState(false);
    const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

    useEffect(() => {
        // Load Razorpay script
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;
        document.body.appendChild(script);

        // Initialize EmailJS
        emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "");

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    const handleServiceChange = (serviceName: string) => {
        const service = services.find(s => s.name === serviceName);
        setSelectedService(service || null);
        setFormData({ ...formData, service: serviceName });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedService) {
            alert("Please select a service");
            return;
        }

        setLoading(true);

        try {
            // Create Razorpay order
            const orderRes = await fetch("/api/payment/create-order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    amount: selectedService.price,
                    service: selectedService.name,
                    customerName: formData.name,
                    customerEmail: formData.email,
                }),
            });

            const order = await orderRes.json();

            if (!order.orderId) {
                throw new Error("Failed to create order");
            }

            // Open Razorpay checkout
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency,
                name: "Shivangi AstroTarot",
                description: selectedService.name,
                order_id: order.orderId,
                handler: async (response: any) => {
                    // Verify payment
                    const verifyRes = await fetch("/api/payment/verify", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        }),
                    });

                    const verification = await verifyRes.json();

                    if (verification.success) {
                        // Send confirmation email
                        await sendConfirmationEmail(response.razorpay_payment_id);
                        setStep("success");
                    } else {
                        alert("Payment verification failed. Please contact support.");
                    }
                },
                prefill: {
                    name: formData.name,
                    email: formData.email,
                    contact: formData.phone,
                },
                theme: {
                    color: "#7A8B6E",
                },
            };

            const razorpay = new window.Razorpay(options);
            razorpay.open();
        } catch (error) {
            console.error("Payment error:", error);
            alert("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const sendConfirmationEmail = async (paymentId: string) => {
        try {
            await emailjs.send(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
                {
                    to_name: formData.name,
                    to_email: formData.email,
                    service: selectedService?.name,
                    amount: selectedService?.price,
                    payment_id: paymentId,
                    birth_date: formData.birthDate,
                    birth_time: formData.birthTime,
                    birth_place: formData.birthPlace,
                    message: formData.message,
                }
            );
        } catch (error) {
            console.error("Email error:", error);
        }
    };

    // Fallback: Send via WhatsApp if payment not configured
    const handleWhatsAppBooking = () => {
        const message = `Hi Shivangi, I'd like to book: ${formData.service}

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Birth: ${formData.birthDate} ${formData.birthTime} (${formData.birthPlace})

${formData.message}`;

        window.open(`https://wa.me/919599565834?text=${encodeURIComponent(message)}`, "_blank");
    };

    if (step === "success") {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#FAF8F5" }}>
                <div className="text-center p-8 max-w-md">
                    <div className="text-5xl mb-4">✓</div>
                    <h1 className="text-2xl mb-4" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#3D352F" }}>
                        Booking Confirmed!
                    </h1>
                    <p className="mb-2" style={{ color: "#6B5D52" }}>
                        Thank you for your payment. A confirmation email has been sent to <strong>{formData.email}</strong>.
                    </p>
                    <p className="mb-6 text-sm" style={{ color: "#6B5D52" }}>
                        Shivangi will contact you within 24 hours to schedule your {selectedService?.name}.
                    </p>
                    <Link href="/" className="btn">Back to Home</Link>
                </div>
            </div>
        );
    }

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
                        <Link href="/about" className="text-sm hover:opacity-70" style={{ color: "#6B5D52" }}>About</Link>
                        <Link href="/book" className="btn text-sm py-2 px-5">Book Now</Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="pt-32 pb-16 text-center" style={{ backgroundColor: "#FAF8F5" }}>
                <div className="container">
                    <p className="text-sm tracking-[0.2em] uppercase mb-2" style={{ color: "#7A8B6E" }}>Begin Your Journey</p>
                    <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 400, color: "#3D352F" }}>
                        Book a Consultation
                    </h1>
                    <div className="divider"></div>
                </div>
            </section>

            {/* Form */}
            <section className="section pt-8" style={{ backgroundColor: "#FAF8F5" }}>
                <div className="container max-w-lg">
                    <form onSubmit={handleSubmit} className="card space-y-5">
                        <div>
                            <label className="block text-sm mb-1.5" style={{ color: "#3D352F" }}>Name *</label>
                            <input
                                type="text"
                                required
                                className="input"
                                placeholder="Your full name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm mb-1.5" style={{ color: "#3D352F" }}>Email *</label>
                                <input
                                    type="email"
                                    required
                                    className="input"
                                    placeholder="your@email.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm mb-1.5" style={{ color: "#3D352F" }}>Phone *</label>
                                <input
                                    type="tel"
                                    required
                                    className="input"
                                    placeholder="+91 98xxx xxxxx"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm mb-1.5" style={{ color: "#3D352F" }}>Service *</label>
                            <select
                                required
                                className="input"
                                value={formData.service}
                                onChange={(e) => handleServiceChange(e.target.value)}
                            >
                                <option value="">Select a service</option>
                                <optgroup label="Vedic Astrology">
                                    {services.filter(s => s.category === "Astrology").map(s => (
                                        <option key={s.name} value={s.name}>{s.name} - ₹{s.price.toLocaleString()}</option>
                                    ))}
                                </optgroup>
                                <optgroup label="Tarot Readings">
                                    {services.filter(s => s.category === "Tarot").map(s => (
                                        <option key={s.name} value={s.name}>{s.name} - ₹{s.price.toLocaleString()}</option>
                                    ))}
                                </optgroup>
                            </select>
                            {selectedService && (
                                <p className="text-sm mt-2" style={{ color: "#7A8B6E" }}>
                                    Amount: <strong>₹{selectedService.price.toLocaleString()}</strong>
                                </p>
                            )}
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm mb-1.5" style={{ color: "#3D352F" }}>Birth Date</label>
                                <input
                                    type="date"
                                    className="input"
                                    value={formData.birthDate}
                                    onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm mb-1.5" style={{ color: "#3D352F" }}>Birth Time</label>
                                <input
                                    type="time"
                                    className="input"
                                    value={formData.birthTime}
                                    onChange={(e) => setFormData({ ...formData, birthTime: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm mb-1.5" style={{ color: "#3D352F" }}>Birth Place</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="City"
                                    value={formData.birthPlace}
                                    onChange={(e) => setFormData({ ...formData, birthPlace: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm mb-1.5" style={{ color: "#3D352F" }}>Message (optional)</label>
                            <textarea
                                rows={3}
                                className="input resize-none"
                                placeholder="Any specific questions or context..."
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            ></textarea>
                        </div>

                        <button type="submit" className="btn w-full" disabled={loading}>
                            {loading ? "Processing..." : `Pay ₹${selectedService?.price.toLocaleString() || "—"} & Book`}
                        </button>

                        <div className="text-center">
                            <p className="text-xs mb-2" style={{ color: "#6B5D52" }}>— or —</p>
                            <button
                                type="button"
                                onClick={handleWhatsAppBooking}
                                className="text-sm underline"
                                style={{ color: "#25D366" }}
                            >
                                Book via WhatsApp (Pay Later)
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            {/* Contact */}
            <section className="section text-center" style={{ backgroundColor: "#FFFFFF" }}>
                <div className="container">
                    <h2 className="text-xl mb-4" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#3D352F" }}>
                        Direct Contact
                    </h2>
                    <div className="space-y-2 text-sm" style={{ color: "#6B5D52" }}>
                        <p><strong>WhatsApp:</strong> +91 95995 65834</p>
                        <p><strong>Email:</strong> shivangiastro@gmail.com</p>
                        <p><strong>Instagram:</strong> @the_classictarot</p>
                    </div>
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
