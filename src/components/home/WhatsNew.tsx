import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, MessagesSquare, ShieldCheck, ToggleRight } from "lucide-react";
import "../../whats-new.css";

const EASE = [0.22, 1, 0.36, 1] as const;

// Scene start times (seconds) in /whats-new/whats-new.mp4, made in promo/whats-new (Remotion).
const features = [
  {
    start: 0,
    end: 4.5,
    icon: MessagesSquare,
    title: "Live chat rooms",
    text: "Every event can have its own group chat. Join before the night and meet the people going.",
    still: "/whats-new/rooms.webp",
  },
  {
    start: 4.5,
    end: 8.5,
    icon: MessageCircle,
    title: "Follows and private messages",
    text: "Met someone in a room? Follow them and keep talking in a private chat.",
    still: "/whats-new/messages.webp",
  },
  {
    start: 8.5,
    end: 13,
    icon: ShieldCheck,
    title: "Host tools",
    text: "Hosts pin a message, mute for an hour or until the room closes, ban, and switch on announcement mode.",
    still: "/whats-new/host-tools.webp",
  },
  {
    start: 13,
    end: 16.5,
    icon: ToggleRight,
    title: "One switch for organizers",
    text: "Turn on a group chat when you post your event, pick when it opens and write a welcome message.",
    still: "/whats-new/organizers.webp",
  },
];

export default function WhatsNew() {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState(0);

  const active = features.findIndex((f) => time >= f.start && time < f.end);

  const jump = (i: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = features[i].start + 0.05;
    setTime(v.currentTime);
    void v.play().catch(() => {});
  };

  return (
    <section className="v3-section wn" aria-labelledby="wn-title">
      <div className="wn__glow" aria-hidden="true" />
      <div className="v3-container">
        <motion.header
          className="v3-section__header"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="v3-eyebrow">
            <span className="wn__new">New</span> In the latest update
          </p>
          <h2 id="wn-title">
            Find your events.{" "}
            <span className="v3-gradient-text">Find your people.</span>
          </h2>
          <p className="v3-section__sub">
            EventaPulse is not only where you find the night out. Now it is where you meet the
            people going, before you even get there.
          </p>
        </motion.header>

        <div className="wn__grid">
          <motion.div
            className="wn__stage"
            initial={reduce ? false : { opacity: 0, y: 40, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div className="wn__phone">
              <video
                ref={videoRef}
                className="wn__video"
                src="/whats-new/whats-new.mp4"
                poster="/whats-new/poster.jpg"
                autoPlay={!reduce}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Short video of the new chat features in the EventaPulse app"
                onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              />
            </div>
            <div className="wn__bubble wn__bubble--a" aria-hidden="true">
              Who's going tonight? 🎉
            </div>
            <div className="wn__bubble wn__bubble--b" aria-hidden="true">
              Count me in!
            </div>
          </motion.div>

          <ol className="wn__list">
            {features.map((f, i) => {
              const Icon = f.icon;
              const on = i === active;
              const progress = on ? Math.min(1, (time - f.start) / (f.end - f.start)) : 0;
              return (
                <motion.li
                  key={f.title}
                  initial={reduce ? false : { opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                >
                  <button
                    type="button"
                    className={`wn__item${on ? " is-active" : ""}`}
                    onClick={() => jump(i)}
                    aria-pressed={on}
                  >
                    <img className="wn__thumb" src={f.still} alt="" loading="lazy" width={54} height={96} />
                    <span className="wn__body">
                      <span className="wn__title">
                        <Icon size={18} aria-hidden="true" />
                        {f.title}
                      </span>
                      <span className="wn__text">{f.text}</span>
                    </span>
                    <span className="wn__bar" aria-hidden="true">
                      <span style={{ transform: `scaleX(${progress})` }} />
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ol>
        </div>

        <div className="wn__foot">
          <p>
            Rooms are 18+, moderated, and messages are deleted 7 days after the room closes.
          </p>
          <Link to="/organizers" className="v3-btn v3-btn--ghost">
            For organizers <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
