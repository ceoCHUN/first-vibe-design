import { Navbar, Footer } from "./components/layout";
import {
  HeroSection,
  ProblemSection,
  SolutionSection,
  FeaturesSection,
  SocialProofSection,
  ChallengeSection,
  CtaSection,
} from "./components/sections";

/**
 * 랜딩 페이지 스토리 흐름
 * Navbar
 *   ↓ Hook      — HeroSection
 *   ↓ Problem   — ProblemSection
 *   ↓ Solution  — SolutionSection
 *   ↓ Features  — FeaturesSection
 *   ↓ Social    — SocialProofSection
 *   ↓ Challenge — ChallengeSection
 *   ↓ CTA       — CtaSection
 * Footer
 */
export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <FeaturesSection />
        <SocialProofSection />
        <ChallengeSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
