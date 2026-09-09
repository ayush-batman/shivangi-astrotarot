"use client";
import { useState } from "react";
import { whatsapp } from "@/lib/content";
const topics = [
  {
    name: "Love & relationships",
    title: "Understand your connection.",
    text: "Explore relationship questions through tarot, or discuss birth chart compatibility for marriage.",
    message:
      "Hi Shivangi, I would like guidance on love and relationships. Could you help me choose a consultation?",
  },
  {
    name: "Career & direction",
    title: "Make room for your next move.",
    text: "Bring your career questions to a personal astrology or tarot session and explore the choices ahead.",
    message:
      "Hi Shivangi, I would like to discuss my career and direction. Could you share the consultation options?",
  },
  {
    name: "My birth chart",
    title: "Get to know your chart.",
    text: "Explore your Kundli, planetary periods and the questions that matter to you in a Vedic astrology consultation.",
    message:
      "Hi Shivangi, I would like a Vedic astrology consultation. What birth details should I share?",
  },
  {
    name: "I’m not sure yet",
    title: "You can start with a question.",
    text: "You do not need to know which reading to book. Tell Shivangi what is on your mind and find your starting point together.",
    message:
      "Hi Shivangi, I am new to readings and would like some help choosing a session.",
  },
];
export function ReadingFinder() {
  const [selected, setSelected] = useState(0);
  return (
    <div className="reading-finder">
      <div
        className="topic-options"
        aria-label="Choose what you would like guidance with"
      >
        {topics.map((topic, i) => (
          <button
            key={topic.name}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <span>0{i + 1}</span>
            {topic.name}
            <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div className="topic-result" aria-live="polite">
        <span className="eyebrow">YOUR STARTING POINT</span>
        <h3>{topics[selected].title}</h3>
        <p>{topics[selected].text}</p>
        <a
          className="button"
          href={whatsapp(topics[selected].message)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Discuss my reading <span aria-hidden="true">↗</span>
        </a>
        <small>
          Opens WhatsApp. Confirm the fee and availability before booking.
        </small>
      </div>
    </div>
  );
}
