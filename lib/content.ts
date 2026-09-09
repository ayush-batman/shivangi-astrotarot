export const whatsapp = (
  message = "Hi Shivangi, I'd like to book a consultation.",
) => `https://wa.me/919560679040?text=${encodeURIComponent(message)}`;
export const services = [
  {
    name: "Vedic Astrology",
    slug: "astrology",
    image: "/astrology.jpg",
    eyebrow: "UNDERSTAND YOUR CHART",
    description:
      "Explore your birth chart and the questions you bring to it, with a personal Vedic astrology consultation.",
    items: [
      "Detailed birth chart (Kundli) analysis",
      "Vedic astrology consultations",
      "Career and finance astrology guidance",
      "Personalised remedies and gemstone recommendations",
      "Planetary transit and Dasha analysis",
      "Yearly and monthly horoscope readings",
      "Spiritual growth and life path guidance",
    ],
  },
  {
    name: "Tarot Readings",
    slug: "tarot",
    image: "/tarot.jpg",
    eyebrow: "MAKE SPACE FOR CLARITY",
    description:
      "A thoughtful conversation through the cards, centred on your relationships, decisions and next chapter.",
    items: [
      "Love, career and life readings",
      "Relationship and connection insights",
      "Guidance for decision-making",
      "Energy and aura readings",
      "Healing and manifestation spreads",
      "Yes/no and quick clarity readings",
      "Twin flame and soulmate readings",
      "Shadow work and self-discovery",
      "Past life karmic readings",
      "Online sessions by video, chat or voice notes",
    ],
  },
  {
    name: "Love & Compatibility",
    slug: "compatibility",
    image: "/relationships.jpg",
    eyebrow: "EXPLORE YOUR CONNECTION",
    description:
      "Bring your relationship questions to a personal session on connection, compatibility and marriage.",
    items: [
      "Marriage matchmaking (Guna Milan)",
      "Relationship and love compatibility reports",
      "Vedic marriage compatibility consultations",
    ],
  },
];
export const certificates: { title: string; issuer: string; image: string }[] =
  [];
export const articles = [
  {
    slug: "prepare-for-your-first-tarot-reading",
    category: "TAROT",
    title: "Your first tarot reading: a little preparation goes a long way",
    excerpt:
      "What to ask, what to bring, and how to make space for a useful conversation.",
    image: "/tarot.jpg",
    read: "3 min read",
    sections: [
      {
        heading: "Start with what matters to you",
        text: "Before a session, write down the situation you want to explore. A few clear sentences are enough. You do not need to arrive with the perfect question or any previous knowledge of tarot.",
      },
      {
        heading: "Ask questions that leave room for reflection",
        text: "Try “What could I consider as I make this decision?” or “What patterns am I noticing in this relationship?” Keep your own judgement at the centre of the conversation. A reading can be a prompt for reflection; it does not make a decision for you.",
      },
      {
        heading: "Make a little space",
        text: "Choose somewhere quiet for an online session. Keep a notebook nearby, and ask for clarification whenever something is unclear. Before booking, confirm the format, duration and fee with Shivangi.",
      },
      {
        heading: "Take your time afterwards",
        text: "Write down what felt useful and any practical questions you want to revisit. You do not need to act on everything immediately.",
      },
    ],
  },
  {
    slug: "astrology-or-tarot",
    category: "GETTING STARTED",
    title: "Astrology or tarot? Find your starting point",
    excerpt:
      "Two different ways to begin a conversation about the questions on your mind.",
    image: "/astrology.jpg",
    read: "2 min read",
    sections: [
      {
        heading: "A birth-chart conversation",
        text: "A Vedic astrology consultation uses your birth chart as its starting point. If you are interested in that tradition, share your questions and ask which birth details are needed before your appointment.",
      },
      {
        heading: "A conversation through the cards",
        text: "A tarot session uses cards as a focus for discussion and reflection. It can begin with a particular situation or a broader question you want to explore.",
      },
      {
        heading: "You do not have to decide alone",
        text: "Tell Shivangi what you would like to discuss. She can explain the available formats and help you choose a session. These practices are not a substitute for qualified medical, legal or financial advice.",
      },
    ],
  },
  {
    slug: "bring-clarity-to-your-questions",
    category: "REFLECTION",
    title: "Better questions, more meaningful conversations",
    excerpt:
      "A small shift in how you ask can give your session a clearer focus.",
    image: "/relationships.jpg",
    read: "2 min read",
    sections: [
      {
        heading: "Name the situation",
        text: "Describe what is happening in your own words. Separate what you know from what you are assuming. This creates a clearer starting point for any reflective conversation.",
      },
      {
        heading: "Focus on your part",
        text: "Questions about your choices and boundaries are often more useful than trying to establish what another person thinks. For example: “What do I need from this connection?” or “What would help me feel ready for a change?”",
      },
      {
        heading: "Leave with one practical next step",
        text: "A conversation can bring up many ideas. Choose one small action that makes sense to you, such as writing down your priorities or having an honest conversation. Keep ownership of your decisions.",
      },
    ],
  },
];
