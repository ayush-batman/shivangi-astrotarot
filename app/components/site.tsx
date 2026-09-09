import Link from "next/link";
import { BagLink } from "./bag";
import { Navigation } from "./navigation";
import { MobileMenu } from "./mobile-menu";
import Image from "next/image";
import { whatsapp } from "@/lib/content";
import { WhatsApp } from "./icons/whatsapp";
export function Arrow() {
  return <span aria-hidden="true">↗</span>;
}
export function Header() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="topline">
        PERSONAL GUIDANCE. A DEEPER CONNECTION TO YOURSELF.
      </div>
      <header className="header">
        <Link href="/" className="brand" aria-label="Shivangi Rai home">
          <Image src="/logo.png" alt="" width={54} height={54} sizes="54px" />
          <span>
            SHIVANGI RAI<small>ASTROLOGY & TAROT</small>
          </span>
        </Link>
        <Navigation />
        <Link className="button header-book" href="/contact">
          Book a consultation <Arrow />
        </Link>
        <BagLink />
        <MobileMenu />
      </header>
    </>
  );
}
export function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <Link className="brand" href="/">
              <span>
                SHIVANGI RAI<small>ASTROLOGY & TAROT</small>
              </span>
            </Link>
            <p>
              Vedic wisdom. Intuitive guidance.
              <br />A space for your questions.
            </p>
          </div>
          <div>
            <p className="eyebrow">EXPLORE</p>
            <Link href="/about">Meet Shivangi</Link>
            <Link href="/services">Consultations</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/blog">Journal</Link>
          </div>
          <div>
            <p className="eyebrow">LET’S CONNECT</p>
            <a href={whatsapp()}>+91 95606 79040</a>
            <a href="mailto:shivangiastro@gmail.com">shivangiastro@gmail.com</a>
            <a
              href="https://www.instagram.com/the_classictarot/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram <Arrow />
            </a>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© {new Date().getFullYear()} Shivangi Rai</span>
          <span>Guidance for reflection. Your choices remain yours.</span>
          <Link href="/shop/policies">Shop policies</Link>
          <Link href="/privacy-policy">Privacy</Link>
        </div>
      </footer>
      <a
        className="floating-chat"
        href={whatsapp()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Shivangi on WhatsApp"
      >
        <WhatsApp size={18} aria-hidden="true" /> WhatsApp
      </a>
    </>
  );
}
export function ContactBand() {
  return (
    <section className="contact-band">
      <div className="wrap">
        <span className="eyebrow">YOUR NEXT CHAPTER</span>
        <h2>
          Let’s begin with
          <br />
          <em>your questions.</em>
        </h2>
        <p>Make space for a personal conversation with Shivangi.</p>
        <Link href="/contact" className="button light">
          Book a consultation <Arrow />
        </Link>
      </div>
      <span className="band-sun" aria-hidden="true">
        ☼
      </span>
    </section>
  );
}
