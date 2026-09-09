import Image from "next/image";
import { ContactBand } from "../components/site";
import { certificates } from "@/lib/content";
export const metadata = { title: "Meet Shivangi" };
export default function About() {
  return (
    <>
      <section className="wrap about-grid about-page">
        <div className="about-art">
          <Image
            src="/shivangi-studio-real.webp"
            alt="Shivangi Rai"
            fill
            priority
            sizes="(max-width:760px) 90vw, 440px"
          />
        </div>
        <div>
          <p className="eyebrow">MEET SHIVANGI RAI</p>
          <h1>
            Curiosity led me here.
            <br />
            <em>Connection keeps me here.</em>
          </h1>
          <p>
            I’m Shivangi Rai, an engineer turned astrologer and tarot reader,
            bringing a fresh perspective to Indian tarot and Vedic astrology.
          </p>
          <p>
            My journey started with curiosity and scepticism. Through study and
            personal experience, astrology and tarot became an important part of
            my life—and eventually, my work.
          </p>
          <p>
            Today, people come to me with their stories, their questions and the
            decisions on their minds. I bring Vedic astrology and intuitive
            tarot into a personal conversation, with room for you to pause,
            reflect and find your own direction.
          </p>
          <div className="signature">Shivangi Rai</div>
        </div>
      </section>
      <section className="section soft">
        <div className="wrap">
          <p className="eyebrow">MY APPROACH</p>
          <h2>
            Your story comes <em>first.</em>
          </h2>
          <div className="values-grid">
            <div>
              <span>01</span>
              <h3>A personal conversation</h3>
              <p>
                Your questions shape the session. Start with what feels most
                important to you.
              </p>
            </div>
            <div>
              <span>02</span>
              <h3>Space to reflect</h3>
              <p>
                Explore your relationships, direction and choices through the
                lens of astrology or tarot.
              </p>
            </div>
            <div>
              <span>03</span>
              <h3>Your own direction</h3>
              <p>
                Take what feels useful, ask questions and keep ownership of the
                decisions you make.
              </p>
            </div>
          </div>
        </div>
      </section>
      {certificates.length > 0 && (
        <section id="certifications" className="section wrap">
          <p className="eyebrow">CERTIFICATIONS</p>
          <h2>
            Learning behind <em>the practice.</em>
          </h2>
          <div className="service-grid">
            {certificates.map((c) => (
              <article key={c.title}>
                <Image src={c.image} alt={c.title} width={450} height={320} />
                <h3>{c.title}</h3>
                <p>{c.issuer}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      <ContactBand />
    </>
  );
}
