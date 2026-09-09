import { whatsapp, services } from "@/lib/content";
import { Arrow } from "../components/site";
export const metadata = { title: "Book a consultation" };
export default function Contact() {
  return (
    <section className="wrap section contact-page">
      <div>
        <p className="eyebrow">LET’S CONNECT</p>
        <h1>
          Your questions.
          <br />
          <em>Our starting point.</em>
        </h1>
        <p>
          Choose what you’d like to explore, then message Shivangi on WhatsApp.
          You’ll discuss the right session, current fees and a time that works.
        </p>
        <a className="text-link" href="mailto:shivangiastro@gmail.com">
          shivangiastro@gmail.com <Arrow />
        </a>
        <div className="contact-note">
          <p className="eyebrow">HOW BOOKING WORKS</p>
          <ol>
            <li>Tell Shivangi what you’d like to discuss.</li>
            <li>Confirm the session format, fee and time.</li>
            <li>Receive your appointment details directly.</li>
          </ol>
        </div>
      </div>
      <div className="contact-options">
        <p className="eyebrow">WHAT’S ON YOUR MIND?</p>
        {services.map((s) => (
          <a
            href={whatsapp(
              `Hi Shivangi, I'd like to book a ${s.name} consultation. Could you share the fee, format and available times?`,
            )}
            key={s.slug}
          >
            <span>{s.name}</span>
            <Arrow />
          </a>
        ))}
        <a
          href={whatsapp(
            "Hi Shivangi, I'm not sure which consultation to choose. Could you help me?",
          )}
        >
          <span>Help me choose a session</span>
          <Arrow />
        </a>
        <p>Opens WhatsApp with a message you can review before sending.</p>
      </div>
    </section>
  );
}
