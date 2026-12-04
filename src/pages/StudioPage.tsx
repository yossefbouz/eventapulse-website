import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Bot,
  Building2,
  Check,
  Clapperboard,
  Dumbbell,
  Filter,
  Handshake,
  HardHat,
  KanbanSquare,
  Megaphone,
  PartyPopper,
  PhoneOff,
  Stethoscope,
  TimerOff,
  HelpCircle,
  Wrench,
} from "lucide-react";
import { useSeo, seoData } from "../utils/seo";
import "../studio.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const flow = [
  { icon: Clapperboard, title: "Ad creative", meta: "Video, images, copy" },
  { icon: Megaphone, title: "Meta ads", meta: "Facebook and Instagram" },
  { icon: Filter, title: "Funnel page", meta: "A few quick questions" },
  { icon: Bot, title: "AI agent", meta: "Replies on WhatsApp in seconds" },
  { icon: KanbanSquare, title: "CRM", meta: "Qualified · call booked", hot: true },
];

const problems = [
  {
    icon: PhoneOff,
    title: "Leads that never answer",
    body: "A name and a number from a form, and nobody picks up when you call.",
  },
  {
    icon: TimerOff,
    title: "Calls that go nowhere",
    body: "Hours spent with people who can't afford it, live too far, or were just curious.",
  },
  {
    icon: HelpCircle,
    title: "No idea what works",
    body: "Money goes into ads, but nobody can say which ad brought a paying client.",
  },
];

const steps = [
  {
    icon: Clapperboard,
    title: "Ad creative",
    body: "Images, video and copy made for your offer. Where it helps, AI visuals show people the result before they buy.",
  },
  {
    icon: Megaphone,
    title: "Meta ads",
    body: "We launch and manage your Facebook and Instagram campaigns, and trace every lead back to the ad that brought it.",
  },
  {
    icon: Filter,
    title: "Funnel page",
    body: "A short page that asks what matters to you: need, area, budget, timing. Time-wasters filter themselves out.",
  },
  {
    icon: Bot,
    title: "AI agents",
    body: "An assistant writes first on WhatsApp, answers questions, collects details and hands over only the serious ones.",
  },
  {
    icon: KanbanSquare,
    title: "CRM",
    body: "Every lead on one board, from new to won, with reminders so nobody slips through.",
  },
  {
    icon: Handshake,
    title: "You close",
    body: "You get a qualified client with the full story, ready for the call, the visit or the sale.",
  },
];

const filterBars = [
  "People who see your ad",
  "Click and answer the questions",
  "Chat with the AI agent",
  "Qualified: you call them",
];

const criteria = ["Needs what you sell", "In your area", "Has the budget", "Ready to start", "Makes the decision"];

const board = [
  { stage: "New", cards: [["Lead #214", "Video ad · Instagram"], ["Lead #213", "Carousel · Facebook"]] },
  { stage: "Contacted", cards: [["Lead #210", "AI agent replied"]] },
  { stage: "Qualified", cards: [["Lead #209", "Budget ✓ · ready now"]] },
  { stage: "Call booked", cards: [["Lead #205", "Thu 17:00"]] },
  { stage: "Won", cards: [["Lead #198", "Signed"]] },
];

const funnel = ["Ad", "Form", "Qualified", "Call", "Visit", "Client"];

const industries = [
  { icon: HardHat, label: "Construction and renovation" },
  { icon: Building2, label: "Real estate" },
  { icon: Stethoscope, label: "Clinics and beauty" },
  { icon: Dumbbell, label: "Gyms and coaching" },
  { icon: PartyPopper, label: "Events and venues" },
  { icon: Wrench, label: "Home services" },
];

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

function SectionHeader({ eyebrow, id, title, accent, sub }: { eyebrow: string; id: string; title: string; accent: string; sub?: string }) {
  return (
    <Reveal className="v3-section__header">
      <p className="v3-eyebrow">{eyebrow}</p>
      <h2 id={id}>
        {title} <span className="v3-gradient-text">{accent}</span>
      </h2>
      {sub && <p className="v3-section__sub">{sub}</p>}
    </Reveal>
  );
}

export default function StudioPage() {
  useSeo(seoData.studio);
  const reduce = useReducedMotion();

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
              We build and run your whole lead system: the ads, a funnel that filters, AI agents
              that qualify every enquiry on WhatsApp, and a CRM that shows every step. You only
              talk to people ready to buy.
            </p>
            <div className="v3-hero__actions">
              <Link to="/contact" className="v3-btn v3-btn--primary v3-btn--large">
                Work with us
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href="#system" className="v3-btn v3-btn--ghost v3-btn--large">
                How it works
              </a>
            </div>
          </Reveal>
          <motion.ol
            className="studio-flow"
            aria-label="The lead system, from ad to client"
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } } }}
          >
            {flow.map((f) => (
              <motion.li
                key={f.title}
                className={`studio-flow__node ${f.hot ? "is-hot" : ""}`.trim()}
                variants={{
                  hidden: reduce ? { opacity: 1 } : { opacity: 0, x: 30 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
                }}
              >
                <span className="studio-flow__icon">
                  <f.icon size={18} aria-hidden="true" />
                </span>
                <span className="studio-flow__text">
                  <strong>{f.title}</strong>
                  <span>{f.meta}</span>
                </span>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* The problem */}
      <section className="v3-section studio-tight" aria-labelledby="studio-problem-title">
        <div className="v3-container">
          <SectionHeader
            eyebrow="The problem"
            id="studio-problem-title"
            title="Most lead generation"
            accent="stops at the form."
            sub="You pay for leads, then do all the sorting yourself."
          />
          <div className="studio-grid-3">
            {problems.map((p) => (
              <Reveal key={p.title} className="v3-value">
                <div className="v3-value__icon v3-value__icon--coral">
                  <p.icon size={20} aria-hidden="true" />
                </div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The system */}
      <section className="v3-section studio-tight" id="system" aria-labelledby="studio-steps-title">
        <div className="v3-container">
          <SectionHeader
            eyebrow="The system"
            id="studio-steps-title"
            title="From the first ad"
            accent="to a signed client."
            sub="One team builds and runs every step, so nothing gets lost between the ad and your phone call."
          />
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

      {/* The filter */}
      <section className="v3-section studio-tight" aria-labelledby="studio-filter-title">
        <div className="v3-container">
          <Reveal className="studio-block">
            <div className="studio-block__text">
              <span className="studio-block__n">Qualification</span>
              <h3 id="studio-filter-title">Every lead is filtered twice before it reaches you.</h3>
              <p>
                First the funnel page asks the questions that matter for your business. Then the AI
                agent talks to each person on WhatsApp and checks the rest. You set the rules; only
                the people who pass get to your phone.
              </p>
              <ul className="studio-checks">
                {criteria.map((c) => (
                  <li key={c}>
                    <Check size={16} aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <ol className="studio-filter" aria-label="How leads narrow down">
              {filterBars.map((b, i) => (
                <li key={b} style={{ width: `${100 - i * 18}%` }} className={i === filterBars.length - 1 ? "is-hot" : undefined}>
                  {b}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* The CRM */}
      <section className="v3-section studio-tight" aria-labelledby="studio-crm-title">
        <div className="v3-container">
          <Reveal className="studio-block studio-block--wide">
            <div className="studio-block__text">
              <span className="studio-block__n">Your CRM</span>
              <h3 id="studio-crm-title">See every lead, every step, on one board.</h3>
              <p>
                Leads move by themselves as the AI agent works. Your team marks calls, visits and
                wins, gets reminders, and a weekly dashboard shows where leads drop off, so we fix
                the biggest leak first.
              </p>
            </div>
            <div className="studio-board" aria-label="CRM board, sample data">
              {board.map((col) => (
                <div key={col.stage} className="studio-board__col">
                  <h4>
                    {col.stage} <span>{col.cards.length}</span>
                  </h4>
                  {col.cards.map(([title, meta]) => (
                    <div key={title} className="studio-board__card">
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
            <p className="studio-caption">Sample data</p>
          </Reveal>
        </div>
      </section>

      {/* Who it's for */}
      <section className="v3-section studio-tight" aria-labelledby="studio-who-title">
        <div className="v3-container">
          <SectionHeader
            eyebrow="Who it's for"
            id="studio-who-title"
            title="Any business that sells"
            accent="a big-ticket service."
            sub="If one good client is worth a lot to you, filtering out the rest is worth even more."
          />
          <ul className="studio-industries">
            {industries.map((ind) => (
              <li key={ind.label}>
                <ind.icon size={18} aria-hidden="true" />
                {ind.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Example */}
      <section className="v3-section studio-tight" id="example" aria-labelledby="studio-example-title">
        <div className="v3-container">
          <SectionHeader
            eyebrow="In practice"
            id="studio-example-title"
            title="One system,"
            accent="running for a real client."
            sub="N. Mema Construction, a renovation company in Cyprus, runs on it today. Here is each step as their customers see it."
          />
          <Reveal className="studio-example">
            <figure className="studio-tile">
              <div className="studio-tile__media">
                <img src="/studio/living.webp" alt="Living room, before and after an AI visualisation" loading="lazy" />
              </div>
              <figcaption>
                <span>01 · Creative</span>Before and after AI visualisations from real rooms.
              </figcaption>
            </figure>
            <figure className="studio-tile">
              <div className="studio-tile__media studio-tile__media--video">
                <video
                  src="/studio/mema-ad.mp4"
                  poster="/studio/mema-ad-poster.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Video ad for N. Mema Construction"
                />
              </div>
              <figcaption>
                <span>02 · Meta ads</span>The ad people see on Instagram and Facebook.
              </figcaption>
            </figure>
            <figure className="studio-tile">
              <div className="studio-tile__media studio-tile__media--screen">
                <img src="/studio/form-renovate.webp" alt="Funnel question: what do you want to renovate?" loading="lazy" />
              </div>
              <figcaption>
                <span>03 · Funnel</span>Five taps: the job, the area, ownership, budget, timing.
              </figcaption>
            </figure>
            <figure className="studio-tile">
              <div className="studio-tile__media studio-chat" aria-label="Example WhatsApp conversation">
                <p className="studio-bubble studio-bubble--in">
                  Hi Maria! 👋 Send us photos of your space and we'll prepare a free AI
                  visualisation.
                </p>
                <div className="studio-bubble studio-bubble--out studio-bubble--photo">
                  <span className="studio-crop studio-crop--before" />
                  Here's my kitchen.
                </div>
                <div className="studio-bubble studio-bubble--in studio-bubble--photo">
                  <span className="studio-crop studio-crop--after" />
                  Here's your visualisation. When suits you for a call with the owner?
                </div>
              </div>
              <figcaption>
                <span>04 · AI agent</span>Writes first, collects photos, books the call. Example chat.
              </figcaption>
            </figure>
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
