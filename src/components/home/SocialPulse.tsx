import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import TiltGlare from "../fx/TiltGlare";

const EASE = [0.22, 1, 0.36, 1] as const;

type Moment = {
  src: string;
  alt: string;
  label: string;
  caption: string;
  tone: "coral" | "violet" | "magenta";
  tall?: boolean;
};

const moments: Moment[] = [
  {
    src: "/marketing/generated/app-in-crowd.webp",
    alt: "Hand holding a glowing phone in the middle of a night crowd",
    label: "The app in the moment",
    caption: "Your night starts with one tap",
    tone: "violet",
    tall: true,
  },
  {
    src: "/marketing/generated/beach-party.webp",
    alt: "Beach party at sunset with people dancing by the sea",
    label: "Beach nights",
    caption: "Ayia Napa to Paphos",
    tone: "coral",
  },
  {
    src: "/marketing/generated/crowd-energy.webp",
    alt: "Concert crowd with raised hands under magenta lights",
    label: "Live energy",
    caption: "Concerts & festivals",
    tone: "magenta",
  },
  {
    src: "/marketing/generated/rooftop-friends.webp",
    alt: "Friends laughing on a rooftop terrace at dusk",
    label: "Your people",
    caption: "Plans made together",
    tone: "coral",
    tall: true,
  },
];

export default function SocialPulse() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const driftUp = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const driftDown = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section
      ref={sectionRef}
      className="v3-section v3-social"
      aria-labelledby="v3-social-title"
    >
      <div className="v3-social__bg" aria-hidden="true" />
      <div className="v3-container">
        <motion.header
          className="v3-section__header"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="v3-eyebrow">The pulse of Cyprus</p>
          <h2 id="v3-social-title">
            This is what{" "}
            <span className="v3-gradient-text">going out feels like.</span>
          </h2>
          <p className="v3-section__sub">
            EventaPulse lives where the nights happen — beaches, rooftops,
            stages, and the friends you share them with.
          </p>
        </motion.header>

        <motion.div
          className="v3-social__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {moments.map((m, i) => (
            <motion.div
              key={m.label}
              className={`v3-social__cell ${m.tall ? "v3-social__cell--tall" : ""}`}
              style={reduce ? undefined : { y: i % 2 === 0 ? driftUp : driftDown }}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
              }}
            >
              <TiltGlare className="v3-social__tilt">
                <figure className={`v3-social__card v3-social__card--${m.tone}`}>
                  <img src={m.src} alt={m.alt} loading="lazy" />
                  <figcaption className="v3-social__overlay">
                    <strong>{m.label}</strong>
                    <span>{m.caption}</span>
                  </figcaption>
                </figure>
              </TiltGlare>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
