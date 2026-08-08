import { motion, useReducedMotion } from "motion/react";
import { AppStoreBadge, GooglePlayBadge } from "../StoreBadges";

const EASE = [0.22, 1, 0.36, 1] as const;

const APP_STORE_URL = "https://apps.apple.com/cy/app/eventapulse/id6762138395";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.eventapulse.app";

export default function FinalCTA() {
  const reduce = useReducedMotion();
  return (
    <section id="join" className="v3-final" aria-labelledby="v3-final-title">
      <div
        className="v3-final__brand-image"
        aria-hidden="true"
        style={{ backgroundImage: "url(/marketing/generated/brand-pulse.webp)" }}
      />
      <div className="v3-final__mesh" aria-hidden="true" />
      <div className="v3-final__noise" aria-hidden="true" />

      <motion.div
        className="v3-container v3-final__inner"
        initial={reduce ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <p className="v3-eyebrow v3-eyebrow--light">Live on iOS &amp; Android</p>
        <h2 id="v3-final-title" className="v3-final__title">
          Ready to discover{" "}
          <span className="v3-gradient-text v3-gradient-text--warm">Cyprus?</span>
        </h2>
        <p className="v3-final__sub">
          Download EventaPulse free on the App Store or Google Play.
        </p>

        <div className="v3-final__actions v3-hero__actions--badges">
          <AppStoreBadge href={APP_STORE_URL} />
          <GooglePlayBadge href={PLAY_STORE_URL} />
        </div>
      </motion.div>
    </section>
  );
}
