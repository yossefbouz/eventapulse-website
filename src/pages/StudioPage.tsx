import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Bot,
  Clapperboard,
  Filter,
  Handshake,
  KanbanSquare,
  Megaphone,
  Check,
} from "lucide-react";
import { useSeo, seoData } from "../utils/seo";
import "../studio.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const steps = [
  {
    icon: Clapperboard,
    title: "Ad creative",
    body: "Images, video and copy made for your offer. AI visualisations show people the result before they buy.",
  },
  {
    icon: Megaphone,
    title: "Meta ads",
    body: "We launch and manage your Facebook and Instagram campaigns, and trace every lead back to the ad that brought it.",
  },
  {
    icon: Filter,
    title: "Funnel page",
    body: "A short form that asks what matters: what, where, budget, timing. Time-wasters filter themselves out.",
  },
  {
    icon: Bot,
    title: "AI agents",
    body: "An assistant answers on WhatsApp in seconds, collects details and photos, and hands over the serious ones.",
  },
  {
    icon: KanbanSquare,
    title: "CRM",
    body: "Every lead on one board, from new to won, with reminders so nobody slips through.",
  },
  {
    icon: Handshake,
    title: "You close",
    body: "You get a qualified client with the full story, ready for the call or the visit.",
  },
];

const visuals = [
  { src: "/studio/kitchen-galley.webp", alt: "Galley kitchen, before and after an AI visualisation" },
  { src: "/studio/living.webp", alt: "Living room, before and after an AI visualisation" },
  { src: "/studio/bathroom.webp", alt: "Bathroom, before and after an AI visualisation" },
  { src: "/studio/kitchen-island.webp", alt: "Island kitchen, before and after an AI visualisation" },
];

const questions = [
  "What do you want to renovate?",
  "Where is the property?",
  "Is the property yours?",
  "What's your budget?",
  "When would you like to start?",
];

const board = [
  { stage: "New", cards: [["Kitchen", "Limassol · ASAP"], ["Bathroom", "Paphos · 1–3 months"]] },
  { stage: "Contacted", cards: [["Whole house", "Nicosia · photos sent"]] },
  { stage: "Booked", cards: [["Kitchen", "Nicosia · call Thu 17:00"]] },
  { stage: "Visited", cards: [["Exterior", "Limassol · quote next"]] },
  { stage: "Won", cards: [["Kitchen", "Paphos · signed"]] },
];

const funnel = ["Ad", "Form", "Qualified", "Call", "Visit", "Contract"];

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export default function StudioPage() {
  useSeo(seoData.studio);

  return (
    <div className="v3-page studio" id="top">
      {/* Hero */}
      <section className="studio-hero" aria-labelledby="studio-hero-title">
        <div className="v3-container studio-hero__inner">
          <Reveal className="studio-hero__copy">
            <p className="v3-eyebrow">EventaPulse Studio</p>
            <h1 id="studio-hero-title" className="v3-hero__title studio-hero__title">
              Qualified clients. <span className="v3-gradient-text">Not just leads.</span>
            </h1>
            <p className="v3-hero__sub">
              We make your ads, run them on Meta, send the clicks to a funnel that filters, and
              let AI agents qualify every enquiry on WhatsApp. You follow it all in one CRM, and
              you only talk to people ready to buy.
            </p>
            <div className="v3-hero__actions">
              <Link to="/contact" className="v3-btn v3-btn--primary v3-btn--large">
                Work with us
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href="#case" className="v3-btn v3-btn--ghost v3-btn--large">
                See a real project
              </a>
            </div>
          </Reveal>
          <Reveal className="studio-hero__media">
            <div className="studio-phone">
              <video
                src="/studio/mema-ad.mp4"
                poster="/studio/mema-ad-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                aria-label="A video ad we made for N. Mema Construction"
              />
            </div>
            <p className="studio-caption">A live ad from our Mema Construction campaign</p>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="v3-section" aria-labelledby="studio-steps-title">
        <div className="v3-container">
          <Reveal className="v3-section__header">
            <p className="v3-eyebrow">Lead generation, end to end</p>
            <h2 id="studio-steps-title">
              From the first ad <span className="v3-gradient-text">to a signed client.</span>
            </h2>
            <p className="v3-section__sub">
              One team builds and runs every step, so nothing gets lost between the ad and your
              phone call.
            </p>
          </Reveal>
          <ol className="studio-steps">
            {steps.map((s, i) => (
              <li key={s.title} className="v3-value studio-step">
                <span className="studio-step__n">{String(i + 1).padStart(2, "0")}</span>
                <div className="v3-value__icon v3-value__icon--violet">
                  <s.icon size={20} aria-hidden="true" />
                </div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Case study */}
      <section className="v3-section studio-case" id="case" aria-labelledby="studio-case-title">
        <div className="v3-container">
          <Reveal className="v3-section__header">
            <p className="v3-eyebrow">Case study</p>
            <h2 id="studio-case-title">
              N. Mema <span className="v3-gradient-text">Construction</span>
            </h2>
            <p className="v3-section__sub">
              A renovation company in Cyprus. We built their whole lead system: the ads, the
              funnel, a WhatsApp AI agent and the CRM their team works from every day.
            </p>
          </Reveal>

          {/* 1. Creative */}
          <Reveal className="studio-block">
            <div className="studio-block__text">
              <span className="studio-block__n">01 · The creative</span>
              <h3>Show the result before the work starts.</h3>
              <p>
                The ads turn real, tired rooms into AI visualisations of the finished renovation.
                One promise across every ad: send a photo of your space and see it renovated,
                free.
              </p>
            </div>
            <div className="studio-gallery">
              {visuals.map((v) => (
                <img key={v.src} src={v.src} alt={v.alt} loading="lazy" />
              ))}
            </div>
          </Reveal>

          {/* 2. Funnel */}
          <Reveal className="studio-block studio-block--flip">
            <div className="studio-block__text">
              <span className="studio-block__n">02 · The funnel</span>
              <h3>Five taps that sort buyers from browsers.</h3>
              <p>
                Every ad opens a short page instead of a long form. Each answer lands in the CRM,
                so the team never asks twice and knows who to call first.
              </p>
              <ul className="studio-checks">
                {questions.map((q) => (
                  <li key={q}>
                    <Check size={16} aria-hidden="true" />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
            <div className="studio-screens">
              <img src="/studio/form-renovate.webp" alt="Funnel question: what do you want to renovate?" loading="lazy" />
              <img src="/studio/form-budget.webp" alt="Funnel question: what's your budget?" loading="lazy" />
            </div>
          </Reveal>

          {/* 3. AI agent */}
          <Reveal className="studio-block">
            <div className="studio-block__text">
              <span className="studio-block__n">03 · The AI agent</span>
              <h3>A reply in seconds, on WhatsApp.</h3>
              <p>
                The moment the form is sent, the assistant writes first. It asks for photos,
                confirms the project, and books a call with the owner. A person approves every
                visualisation before it goes out.
              </p>
            </div>
            <div className="studio-chat" aria-label="Example WhatsApp conversation">
              <div className="studio-chat__head">
                <img src="/studio/mema-logo.png" alt="" />
                <span>N. Mema Construction</span>
              </div>
              <p className="studio-bubble studio-bubble--in">
                Hi Maria! 👋 Thanks for contacting N. Mema Construction. Send us photos of your
                space and we'll prepare a complimentary AI visualisation. Or we can arrange a
                quick call first. Which would you prefer?
              </p>
              <div className="studio-bubble studio-bubble--out studio-bubble--photo">
                <span className="studio-crop studio-crop--before" />
                Photos! Here's my kitchen.
              </div>
              <p className="studio-bubble studio-bubble--in">
                Thanks! A full kitchen in Limassol, starting in 1 to 3 months. Did we get that
                right?
              </p>
              <p className="studio-bubble studio-bubble--out">Yes, exactly.</p>
              <div className="studio-bubble studio-bubble--in studio-bubble--photo">
                <span className="studio-crop studio-crop--after" />
                Here's your visualisation. When suits you for a quick call with the owner?
              </div>
              <p className="studio-chat__note">Example conversation</p>
            </div>
          </Reveal>

          {/* 4. CRM */}
          <Reveal className="studio-block studio-block--wide">
            <div className="studio-block__text">
              <span className="studio-block__n">04 · The CRM</span>
              <h3>Every lead, every step, one board.</h3>
              <p>
                Leads move by themselves from New to Contacted to Booked. The team marks visits
                and wins, gets reminders after each call, and a weekly dashboard shows where
                leads drop off, so we fix the biggest leak first.
              </p>
            </div>
            <div className="studio-board" aria-label="CRM board, sample data">
              {board.map((col) => (
                <div key={col.stage} className="studio-board__col">
                  <h4>
                    {col.stage} <span>{col.cards.length}</span>
                  </h4>
                  {col.cards.map(([title, meta]) => (
                    <div key={title + meta} className="studio-board__card">
                      <strong>{title}</strong>
                      <span>{meta}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <ol className="studio-funnel" aria-label="What the weekly dashboard follows">
              {funnel.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ol>
            <p className="studio-caption">Sample data. The real board holds client details we keep private.</p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="v3-final" aria-labelledby="studio-cta-title">
        <div className="v3-final__mesh" aria-hidden="true" />
        <div className="v3-final__noise" aria-hidden="true" />
        <Reveal className="v3-container v3-final__inner">
          <p className="v3-eyebrow v3-eyebrow--light">EventaPulse Studio</p>
          <h2 id="studio-cta-title" className="v3-final__title">
            Want this for <span className="v3-gradient-text">your business?</span>
          </h2>
          <p className="v3-final__sub">
            Tell us what you sell and who you sell to. We'll show you how the system would work
            for you.
          </p>
          <div className="v3-final__actions">
            <Link to="/contact" className="v3-btn v3-btn--primary v3-btn--large">
              Book a call
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
