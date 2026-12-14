import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { useSeo, seoData } from "../utils/seo";
import "../studio.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const rules = [
  "Replied to the assistant on WhatsApp",
  "Owns the property, or is buying it",
  "Lives in a district Mema covers",
  "Wants to start, not just looking",
];

const rings = ["Sees the ad", "Fills in the form", "Talks to the assistant"];

const parts = [
  {
    name: "Ad creative",
    body: "Video, photos and words made for your offer, with AI visualisations where they help people picture the result.",
  },
  {
    name: "Meta campaigns",
    body: "Facebook and Instagram, checked every morning. Each enquiry is traced back to the ad that brought it.",
  },
  {
    name: "The form",
    body: "A short page that asks the few questions that decide whether a client is right for you.",
  },
  {
    name: "WhatsApp assistant",
    body: "Writes within seconds, collects photos and details, and passes the serious people to your team.",
  },
  {
    name: "CRM and dashboard",
    body: "Every enquiry on one board from new to signed, with reminders and a weekly report on where people drop off.",
  },
];

/** The three arcs of the Eventa Pulse logo, drawn as strokes. */
function PulseArcs({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <circle className="arc arc--violet" cx="100" cy="100" r="92" pathLength={100} style={{ "--len": 48, "--rot": "135deg" } as CSSProperties} />
      <circle className="arc arc--orange" cx="100" cy="100" r="84" pathLength={100} style={{ "--len": 52, "--rot": "20deg" } as CSSProperties} />
      <circle className="arc arc--cyan" cx="100" cy="100" r="76" pathLength={100} style={{ "--len": 56, "--rot": "305deg" } as CSSProperties} />
    </svg>
  );
}

function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

function Stop({ time, title, children, art, i }: { time: string; title: string; children: ReactNode; art: ReactNode; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      className="route__stop"
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: EASE, delay: reduce ? 0 : i * 0.08 }}
    >
      <span className="route__time">{time}</span>
      <div className="route__art">{art}</div>
      <h3>{title}</h3>
      <p>{children}</p>
    </motion.li>
  );
}

export default function StudioPage() {
  useSeo(seoData.studio);

  return (
    <div className="v3-page studio" id="top">
      {/* Hero */}
      <section className="sx-hero" aria-labelledby="studio-hero-title">
        <div className="v3-container sx-hero__inner">
          <Reveal className="sx-hero__copy">
            <p className="sx-label">
              <PulseArcs className="sx-label__mark" />
              EventaPulse Studio
              <span>Lead generation for businesses in Cyprus</span>
            </p>
            <h1 id="studio-hero-title" className="sx-hero__title">
              From one ad to a <em>booked call.</em>
            </h1>
            <p className="sx-hero__sub">
              We make the ad and run it on Facebook and Instagram. A WhatsApp assistant talks to everyone
              who answers, and you call the people who have a real job, a budget and a start date.
            </p>
            <div className="sx-hero__actions">
              <Link to="/contact" className="v3-btn v3-btn--primary v3-btn--large">
                Book a call
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href="#route" className="sx-link">
                Follow one enquiry
              </a>
            </div>
          </Reveal>

          <figure className="sx-hero__stage">
            <PulseArcs className="sx-hero__arcs" />
            <div className="sx-phone">
              <video
                src="/studio/mema-ad.mp4"
                poster="/studio/mema-ad-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                aria-label="Video ad for N. Mema Construction: send a photo of your space and see it renovated"
              />
            </div>
            <figcaption className="sx-hero__caption">
              Our video ad for N. Mema Construction, a renovation company in Cyprus.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* One enquiry, start to finish */}
      <section className="sx-section" id="route" aria-labelledby="studio-route-title">
        <div className="v3-container">
          <Reveal className="sx-head">
            <p className="sx-kicker">The route</p>
            <h2 id="studio-route-title">Follow one enquiry.</h2>
            <p>
              This is how a homeowner reaches N. Mema Construction. The ad, the form and the visualisation
              are real. Maria is an example.
            </p>
          </Reveal>

          <ol className="route">
            <Stop
              i={0}
              time="0:00"
              title="She sees the ad"
              art={<img src="/studio/mema-ad-poster.jpg" alt="Instagram ad: send us a photo of your space" loading="lazy" />}
            >
              A video on Instagram offers a free AI visualisation of her space. She taps Apply now.
            </Stop>
            <Stop
              i={1}
              time="+1 min"
              title="Five questions"
              art={
                <div className="route__forms">
                  <img src="/studio/form-renovate.webp" alt="Form question: what do you want to renovate? Kitchen" loading="lazy" />
                  <img src="/studio/form-budget.webp" alt="Form question: what's your budget? €10,000 to €25,000" loading="lazy" />
                </div>
              }
            >
              What she wants done, where, whether she owns the place, her budget and when she wants to start.
            </Stop>
            <Stop
              i={2}
              time="+1 min"
              title="WhatsApp writes first"
              art={
                <div className="studio-chat" aria-label="Example WhatsApp conversation">
                  <p className="studio-bubble studio-bubble--in">
                    Hi Maria! Send us a few photos of your space and we'll prepare a free AI visualisation.
                  </p>
                  <div className="studio-bubble studio-bubble--out studio-bubble--photo">
                    <span className="studio-crop studio-crop--before" />
                    Here's my kitchen.
                  </div>
                </div>
              }
            >
              The assistant greets her by name and asks for photos. She sends her kitchen.
            </Stop>
            <Stop
              i={3}
              time="+25 min"
              title="She sees it finished"
              art={<img className="is-whole" src="/studio/kitchen-galley.webp" alt="Galley kitchen before, and an AI visualisation of it renovated" loading="lazy" />}
            >
              Our team turns her photo into an AI visualisation and sends it back in the same chat.
            </Stop>
            <Stop
              i={4}
              time="Next day"
              title="The owner calls her"
              art={
                <div className="route__crm" aria-label="CRM card, sample data">
                  <ol className="route__stages" aria-hidden="true">
                    <li>New</li>
                    <li>Contacted</li>
                    <li>Qualified</li>
                    <li className="is-now">Call booked</li>
                  </ol>
                  <div className="route__card">
                    <strong>Maria</strong>
                    <span>Kitchen · Limassol</span>
                    <span>Owns it · €10–25k · 1 to 3 months</span>
                    <span>2 photos · visualisation sent</span>
                    <b>Call Thu 17:00</b>
                  </div>
                  <small>Sample card</small>
                </div>
              }
            >
              She picked the time. He calls with her photos, budget and answers already in front of him.
            </Stop>
          </ol>
        </div>
      </section>

      {/* Who gets through */}
      <section className="sx-section" aria-labelledby="studio-filter-title">
        <div className="v3-container sx-filter">
          <Reveal className="sx-filter__rings">
            <ol className="rings" aria-label="How enquiries narrow down">
              {rings.map((r, i) => (
                <li key={r} className={`rings__ring rings__ring--${i}`}>
                  <span>{r}</span>
                </li>
              ))}
              <li className="rings__core">
                <span>Reaches your phone</span>
              </li>
            </ol>
          </Reveal>
          <Reveal className="sx-filter__copy" delay={0.1}>
            <p className="sx-kicker">Who gets through</p>
            <h2 id="studio-filter-title">You decide who is worth a call.</h2>
            <p>
              The form and the assistant check every enquiry against your rules. People who don't pass still
              get a polite answer. They never reach your phone.
            </p>
            <div className="sx-rules">
              <p className="sx-rules__title">Qualified, for N. Mema Construction</p>
              <ul>
                {rules.map((r) => (
                  <li key={r}>
                    <Check size={16} aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What we run */}
      <section className="sx-section" aria-labelledby="studio-parts-title">
        <div className="v3-container">
          <Reveal className="sx-head">
            <p className="sx-kicker">What we run</p>
            <h2 id="studio-parts-title">Everything between the ad and your phone.</h2>
          </Reveal>
          <ol className="ledger">
            {parts.map((p, i) => (
              <Reveal key={p.name} className="ledger__row" delay={i * 0.05}>
                <span className="ledger__n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.name}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <p className="sx-fit">
              It pays off when one client is worth thousands: <span>renovation</span>, <span>real estate</span>,{" "}
              <span>clinics</span>, <span>gyms</span>, <span>venues</span> and <span>home services</span>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="sx-cta" aria-labelledby="studio-cta-title">
        <PulseArcs className="sx-cta__arcs" />
        <Reveal className="v3-container sx-cta__inner">
          <h2 id="studio-cta-title">Tell us what you sell.</h2>
          <p>We'll show you what the route would look like for your business.</p>
          <Link to="/contact" className="v3-btn v3-btn--primary v3-btn--large">
            Book a call
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
