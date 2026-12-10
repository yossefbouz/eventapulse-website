import { useEffect } from "react";
import DifferentiatorStrip from "../components/home/DifferentiatorStrip";
import FinalCTA from "../components/home/FinalCTA";
import HeroSection from "../components/home/HeroSection";
import OrganizerCallout from "../components/home/OrganizerCallout";
import ProductPreview from "../components/home/ProductPreview";
import ProofBar from "../components/home/ProofBar";
import SocialPulse from "../components/home/SocialPulse";
import SplitEntry from "../components/home/SplitEntry";
import TeamSection from "../components/home/TeamSection";
import ValueCards from "../components/home/ValueCards";
import WhatsNew from "../components/home/WhatsNew";
import { useSeo, seoData } from "../utils/seo";

export default function HomePage() {
  useSeo(seoData.home);

  useEffect(() => {
    const root = document.documentElement;
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const scrollable = Math.max(root.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / scrollable, 0), 1);
      root.style.setProperty("--home-scroll-progress", progress.toFixed(4));
    };

    const requestUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      root.style.removeProperty("--home-scroll-progress");
    };
  }, []);

  return (
    <div className="v3-page" id="top">
      <HeroSection />
      <DifferentiatorStrip />
      <ProofBar />
      <ProductPreview />
      <WhatsNew />
      <SocialPulse />
      <ValueCards />
      <OrganizerCallout />
      <SplitEntry />
      <TeamSection />
      <FinalCTA />
    </div>
  );
}
