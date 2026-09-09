import Image from "next/image";
import Link from "next/link";
import { Arrow, ContactBand } from "./components/site";
import { articles, certificates } from "@/lib/content";
import { ReadingFinder } from "./components/reading-finder";
import { Reveal, WordReveal } from "./components/reveal";

function Celestial({ type = "sun" }: { type?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="78" />
      <circle cx="100" cy="100" r="65" />
      {Array.from({ length: 24 }, (_, i) => (
        <path key={i} d="M100 15V29" transform={`rotate(${i * 15} 100 100)`} />
      ))}
      {type === "cards" ? (
        <>
          <rect
            x="66"
            y="56"
            width="60"
            height="86"
            rx="4"
            transform="rotate(-12 96 99)"
          />
          <rect
            x="81"
            y="62"
            width="60"
            height="86"
            rx="4"
            transform="rotate(12 111 105)"
          />
          <path d="m111 84 6 15 15 6-15 6-6 15-6-15-15-6 15-6Z" />
        </>
      ) : type === "love" ? (
        <>
          <circle cx="80" cy="100" r="29" />
          <circle cx="119" cy="100" r="29" />
          <path d="M100 61v78M61 100h78" />
        </>
      ) : (
        <>
          <circle cx="100" cy="100" r="30" />
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d="M100 57V44"
              transform={`rotate(${i * 30} 100 100)`}
            />
          ))}
          <path d="m100 77 6 17 17 6-17 6-6 17-6-17-17-6 17-6Z" />
        </>
      )}
    </svg>
  );
}
const offerings = [
  {
    slug: "astrology",
    number: "01",
    title: "Your chart.\nA wider perspective.",
    category: "VEDIC ASTROLOGY",
    text: "Your birth chart is the starting point. Your life, questions and choices shape the conversation.",
    type: "sun",
    tags: "Birth chart · Life direction · Planetary periods",
  },
  {
    slug: "tarot",
    number: "02",
    title: "The cards.\nA new conversation.",
    category: "INTUITIVE TAROT",
    text: "For the question you keep coming back to. Explore love, career and the possibilities in front of you.",
    type: "cards",
    tags: "Relationships · Career · Personal clarity",
  },
  {
    slug: "compatibility",
    number: "03",
    title: "Two people.\nA deeper understanding.",
    category: "LOVE & COMPATIBILITY",
    text: "Make space for your relationship questions, from connection and compatibility to marriage.",
    type: "love",
    tags: "Kundli matching · Love · Marriage",
  },
];
export default function Home() {
  return (
    <div className="studio-home">
      <section className="studio-hero wrap">
        <div className="studio-copy">
          <p className="eyebrow">
            <span className="gold-star">✦</span> VEDIC ASTROLOGY & INTUITIVE
            TAROT
          </p>
          <h1>
            Your questions.
            <br />
            Your next
            <br />
            <span>chapter.</span>
          </h1>
          <p className="hero-intro">
            Personal guidance with <strong>Shivangi Rai.</strong>
            <br />
            For matters of the heart, crossroads in your career, and the moments
            you want to understand yourself better.
          </p>
          <Link className="button" href="/contact">
            Find your clarity <Arrow />
          </Link>
          <div className="hero-assurance">
            <span className="assurance-dot" /> One to one consultations{" "}
            <span>·</span> Online, wherever you are
          </div>
        </div>
        <div className="studio-visual">
          <div className="portrait-frame">
            <Image
              src="/shivangi-studio-real.webp"
              fill
              alt="Shivangi Rai in her consultation space, seated beneath a gold zodiac mural"
              sizes="(max-width:760px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="portrait-corner">
            <Celestial />
          </div>
          <div className="portrait-plaque">
            <span>MEET YOUR GUIDE</span>
            <strong>Shivangi Rai</strong>
            <small>Vedic astrologer & tarot reader</small>
            <Link href="/about" aria-label="Meet Shivangi Rai">
              <Arrow />
            </Link>
          </div>
          <span className="image-side-note">
            INTUITION MEETS ANCIENT WISDOM
          </span>
        </div>
        <div className="hero-bottom">
          <span>AN OPEN MIND. A PERSONAL CONNECTION.</span>
          <a href="#find-your-reading">
            Discover your reading <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <div className="studio-ribbon">
        <span>Ancient wisdom</span>
        <i>✦</i>
        <span>Modern questions</span>
        <i>✦</i>
        <span>Personal guidance</span>
        <i>✦</i>
        <span>Your own path</span>
      </div>
      <section className="section wrap studio-services" id="services">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / THE PRACTICE</p>
              <h2>
                Different ways in.
                <br />
                <span>Always about you.</span>
              </h2>
            </div>
            <p>
              Choose the space that feels right for your questions. Every
              consultation begins with you.
            </p>
          </div>
        </Reveal>
        <div className="offering-grid">
          {offerings.map((s) => (
            <Reveal key={s.slug}>
              <Link className="offering" href={`/services#${s.slug}`}>
                <div className="offering-top">
                  <span>{s.number}</span>
                  <Arrow />
                </div>
                <div className="offering-symbol">
                  <Celestial type={s.type} />
                </div>
                <p className="eyebrow">{s.category}</p>
                <h3>
                  {s.title.split("\n").map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </h3>
                <p>{s.text}</p>
                <small>{s.tags}</small>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="studio-about">
        <div className="wrap">
          <div className="about-editorial">
            <div>
              <p className="eyebrow">02 / THE PERSON BEHIND THE PRACTICE</p>
              <h2>
                A curious mind.
                <br />
                An intuitive
                <br />
                <span>calling.</span>
              </h2>
              <Link href="/about" className="text-link">
                Get to know Shivangi <Arrow />
              </Link>
            </div>
            <div className="about-story">
              <span className="gold-star">✦</span>
              <p className="story-lead">
                Before the cards and birth charts, there was an engineer asking
                questions.
              </p>
              <p>
                Shivangi’s journey from engineering to astrology began with
                curiosity. Today, she brings that same enquiring mind to a
                deeply personal practice.
              </p>
              <p>
                Whether you’re navigating a relationship or wondering what comes
                next, your session is a space to talk, reflect and explore your
                own way forward.
              </p>
              <div className="story-signature">
                Shivangi Rai <span>ASTROLOGER. TAROT READER. YOUR GUIDE.</span>
              </div>
            </div>
          </div>
          <div className="photo-story">
            <figure>
              <Image
                src="/shivangi-temple.webp"
                alt="Shivangi visiting a temple"
                width={600}
                height={900}
              />
              <figcaption>Rooted in a personal spiritual journey.</figcaption>
            </figure>
            <figure>
              <Image
                src="/shivangi-opening.webp"
                alt="Shivangi at a ribbon cutting gathering"
                width={600}
                height={900}
              />
              <figcaption>Moments shared. New beginnings.</figcaption>
            </figure>
            <figure>
              <Image
                src="/shivangi-gifting.webp"
                alt="Shivangi sharing a gift hamper at an event"
                width={600}
                height={900}
              />
              <figcaption>
                A thoughtful connection, beyond the reading.
              </figcaption>
            </figure>
          </div>
          {certificates.length > 0 && (
            <div className="service-grid">
              {certificates.map((c) => (
                <article key={c.title}>
                  <Image src={c.image} alt={c.title} width={400} height={300} />
                  <h3>{c.title}</h3>
                  <p>{c.issuer}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <section className="section wrap reading-section" id="find-your-reading">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">03 / FIND YOUR STARTING POINT</p>
              <h2>
                What’s on
                <br />
                <span>your mind?</span>
              </h2>
            </div>
            <p>
              Not sure which session to choose?
              <br />
              Start with what brought you here.
            </p>
          </div>
        </Reveal>
        <ReadingFinder />
      </section>
      <section className="belief-section">
        <div className="wrap">
          <span className="gold-star">✦</span>
          <WordReveal />
          <p>
            Thoughtful guidance. An honest conversation.
            <br />
            The next step is always yours.
          </p>
        </div>
      </section>
      <section className="section wrap process-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">04 / FROM A QUESTION TO A CONVERSATION</p>
            <h2>
              Let’s take it
              <br />
              <span>one step at a time.</span>
            </h2>
          </div>
          <Link href="/contact" className="text-link">
            Book your consultation <Arrow />
          </Link>
        </div>
        <div className="process-grid">
          {[
            [
              "Tell us what’s on your mind",
              "Choose a reading or share your question on WhatsApp. Shivangi can help you find the right session.",
            ],
            [
              "Make it personal",
              "Confirm the fee, timing and format. For astrology, you’ll also be asked for the relevant birth details.",
            ],
            [
              "Have your conversation",
              "Set aside a quiet moment. Bring your questions and make space for a reading centred on you.",
            ],
          ].map(([title, text], i) => (
            <div key={title}>
              <span className="step-number">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="collection-teaser wrap">
        <div className="collection-visual" aria-hidden="true">
          <div className="collection-ring" />
          <div className="edition-card card-one">
            <span>SHIVANGI RAI</span>
            <Celestial type="cards" />
            <small>THE ART OF INTUITION</small>
          </div>
          <div className="edition-card card-two">
            <span>SHIVANGI RAI</span>
            <Celestial />
            <small>A DAILY MOMENT FOR YOU</small>
          </div>
          <span className="concept-caption">A GLIMPSE OF WHAT’S TO COME</span>
        </div>
        <div className="collection-copy">
          <p className="eyebrow">05 / THE UPCOMING COLLECTION</p>
          <h2>
            A little ritual.
            <br />
            <span>Just for you.</span>
          </h2>
          <p>
            Shivangi’s own tarot deck and thoughtfully curated hampers. A new
            way to bring a moment of intention into your everyday.
          </p>
          <span className="coming-label">IN THE MAKING</span>
          <Link href="/shop" className="text-link">
            Discover what’s coming <Arrow />
          </Link>
        </div>
      </section>
      <section className="section wrap studio-journal">
        <div className="section-heading">
          <div>
            <p className="eyebrow">06 / NOTES & REFLECTIONS</p>
            <h2>
              A pause.
              <br />
              <span>A fresh perspective.</span>
            </h2>
          </div>
          <Link href="/blog" className="text-link">
            From the journal <Arrow />
          </Link>
        </div>
        <div className="journal-rows">
          {articles.map((a, i) => (
            <Link href={`/blog/${a.slug}`} key={a.slug}>
              <span className="journal-number">0{i + 1}</span>
              <div>
                <p className="eyebrow">
                  {a.category} / {a.read}
                </p>
                <h3>{a.title}</h3>
              </div>
              <Arrow />
            </Link>
          ))}
        </div>
      </section>
      <section className="section wrap faq home-faq">
        <p className="eyebrow">BEFORE WE BEGIN</p>
        <h2>
          A few things you
          <br />
          <span>might be wondering.</span>
        </h2>
        {[
          [
            "I’ve never had a reading. Where do I start?",
            "Start with what is on your mind. Use the reading finder above or message Shivangi to discuss the right session. No previous experience is needed.",
          ],
          [
            "Are consultations available online?",
            "Yes. Contact Shivangi on WhatsApp to confirm the available format and timing for your session.",
          ],
          [
            "What are the consultation fees?",
            "Fees depend on the session. Confirm the price, duration and availability directly with Shivangi before booking.",
          ],
          [
            "Do I need my birth details?",
            "For a Vedic astrology consultation, you may be asked for your birth date, time and place. Ask Shivangi which details are needed for your chosen reading.",
          ],
          [
            "Can I book a compatibility consultation?",
            "Yes. Relationship and marriage compatibility are available. Shivangi will explain the relevant details needed before your session.",
          ],
          [
            "Can I buy the tarot deck or hampers now?",
            "The collection is being developed. You can enquire about it through the shop page; online purchasing is not yet available.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <span aria-hidden="true">+</span>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <ContactBand />
    </div>
  );
}
