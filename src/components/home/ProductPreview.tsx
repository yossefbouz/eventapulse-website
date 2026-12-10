import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

// Real app screenshots, shown whole (never cropped) inside a phone frame.
const screens = [
  {
    src: "/marketing/app/discover.webp",
    alt: "Discover screen with city filters and the Halloumi Festival Pop-up as featured event",
    title: "Discover",
    caption: "Every event in Cyprus, by city and category.",
  },
  {
    src: "/marketing/app/map.webp",
    alt: "Map of Cyprus with event pins and filters for tonight, music, food and art",
    title: "Map",
    caption: "See what's on near you, across the island.",
  },
  {
    src: "/marketing/app/event.webp",
    alt: "Event page for Napa Nights Foam Party with date, venue, map and Get Tickets button",
    title: "Event page",
    caption: "Date, place, map and tickets in one tap.",
  },
  {
    src: "/marketing/app/calendar.webp",
    alt: "Calendar screen listing the events on one day",
    title: "Calendar",
    caption: "Plan your week, day by day.",
  },
];

export default function ProductPreview() {
  const reduce = useReducedMotion();

  return (
    <section className="v3-section v3-screens-section" aria-labelledby="v3-screens-title">
      <div className="v3-container">
        <motion.header
          className="v3-section__header"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="v3-eyebrow">Inside the app</p>
          <h2 id="v3-screens-title">
            A feed that{" "}
            <span className="v3-gradient-text">feels like Cyprus.</span>
          </h2>
          <p className="v3-section__sub">
            Real events, real photography, real cities. Everything you want to
            do, in one place.
          </p>
        </motion.header>

        <ol className="v3-screens">
          {screens.map((s, i) => (
            <motion.li
              key={s.title}
              className="v3-screens__item"
              initial={reduce ? false : { opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
            >
              <div className="v3-screens__phone">
                <img src={s.src} alt={s.alt} loading="lazy" width={585} height={1266} />
              </div>
              <p className="v3-screens__label">
                <span className="v3-screens__num">0{i + 1}</span>
                <strong>{s.title}</strong>
                <span>{s.caption}</span>
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
