import Image from "next/image";
import { services, whatsapp } from "@/lib/content";
import { Arrow, ContactBand } from "../components/site";
export const metadata = { title: "Personal consultations" };
export default function Services() {
  return (
    <>
      <div className="page-heading wrap">
        <p className="eyebrow">PERSONAL CONSULTATIONS</p>
        <h1>
          Start with what
          <br />
          <em>matters to you.</em>
        </h1>
        <p>
          Explore the services below. Message Shivangi to confirm your session,
          fee and availability.
        </p>
      </div>
      <div className="wrap service-details">
        {services.map((s) => (
          <section id={s.slug} key={s.slug} className="detail-row">
            <div className="detail-image">
              <Image
                src={s.image}
                alt={s.name}
                fill
                sizes="(max-width:760px) 90vw, 40vw"
              />
            </div>
            <div>
              <p className="eyebrow">{s.eyebrow}</p>
              <h2>{s.name}</h2>
              <p>{s.description}</p>
              <ul className="offering-list">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a
                className="button"
                href={whatsapp(
                  `Hi Shivangi, I'd like to enquire about ${s.name}. Please share the fees and available appointments.`,
                )}
              >
                Enquire on WhatsApp <Arrow />
              </a>
            </div>
          </section>
        ))}
      </div>
      <section className="wrap section faq">
        <p className="eyebrow">BEFORE YOU BOOK</p>
        <h2>
          A few things to <em>know.</em>
        </h2>
        <details>
          <summary>How are sessions held?</summary>
          <p>
            Online sessions are available through video call, chat or voice
            notes. Confirm the format with Shivangi when you enquire.
          </p>
        </details>
        <details>
          <summary>What does a session cost?</summary>
          <p>
            Ask for the current fee and duration for your chosen service. Your
            appointment is confirmed directly with Shivangi.
          </p>
        </details>
        <details>
          <summary>What should I prepare?</summary>
          <p>
            Bring your questions. For astrology, ask which birth details are
            needed before your session. Share personal details only when
            required for your consultation.
          </p>
        </details>
        <details>
          <summary>Can I reschedule?</summary>
          <p>
            Contact Shivangi on WhatsApp to discuss a change. Confirm
            cancellation and rescheduling terms before paying.
          </p>
        </details>
      </section>
      <ContactBand />
    </>
  );
}
