import BlurFade from "@/components/magicui/blur-fade";
import HeroScene from "@/components/hero-scene";
import HeroPerch from "@/components/hero-perch";
import HeroSky from "@/components/hero-sky";
import PixelGrass from "@/components/pixel-grass";
import IntroWord from "@/components/intro/intro-word";
import { HeroAward, HeroAvatar, HeroChips, HeroHey, HeroPinwheel } from "@/components/hero-bits";
import ExperienceSection from "@/components/section/experience-section";
import SmallTalkSection from "@/components/section/small-talk-section";
import WorkSection from "@/components/section/work-section";

const BLUR_FADE_DELAY = 0.02;

// The first headline is the page's headline; the scroll swap only changes what is shown.
const HERO_LABEL = "Josh, a designer who became a builder somewhere along the way";

// Home layout follows andreas.vision: sky hero, work grid, a big-title block, footer.
export default function Page() {
  return (
    <div>
      {/* Hero: a pinned scene. Scrolling closes the sky into one square that lands in the
          second headline (hero-scene.tsx drives it; the styles are in globals.css). */}
      <HeroScene>
        <HeroSky />
        <PixelGrass className="hero-grass" kids dissolve shade={0.4} crest={0.28} flowerScale={0.7} waitForIntro />
        <HeroPerch />
        <div className="hero-copy" data-sky-clear>
          <BlurFade delay={BLUR_FADE_DELAY}>
            <h1 className="hero-display intro-headline" aria-label={HERO_LABEL} data-hero-title>
              <span className="hero-before" aria-hidden="true">
                <HeroHey />
                <span className="hero-line">
                  <IntroWord i={0} side="left">I&apos;m</IntroWord>{" "}
                  <IntroWord i={1} side="right">Josh</IntroWord>
                  <IntroWord i={2} side="left">
                    <HeroAvatar />
                  </IntroWord>
                  <IntroWord i={3} side="right">, a</IntroWord>{" "}
                  <IntroWord i={4} side="left">
                    <u>designer</u>
                  </IntroWord>{" "}
                  <IntroWord i={5} side="right">who</IntroWord>{" "}
                  <IntroWord i={6} side="left">became</IntroWord>{" "}
                  <IntroWord i={7} side="right">a</IntroWord>{"\u00a0"}
                  <IntroWord i={8} side="left">
                    <u>builder</u>
                  </IntroWord>{" "}
                  <IntroWord i={9} side="right">somewhere</IntroWord>
                  <IntroWord i={10} side="left">
                    <HeroPinwheel />
                  </IntroWord>
                  <IntroWord i={11} side="right">along</IntroWord>{" "}
                  <IntroWord i={12} side="left">the</IntroWord>{" "}
                  <IntroWord i={13} side="right">way.</IntroWord>
                </span>
                <HeroChips />
                <HeroAward />
              </span>
              <span className="hero-after" aria-hidden="true">
                <IntroWord i={0} side="left">Design</IntroWord>{" "}
                <span className="hero-slot" data-hero-slot />{" "}
                <IntroWord i={1} side="right">Engineer</IntroWord>{" "}
                <IntroWord i={2} side="left">who</IntroWord>{" "}
                <IntroWord i={3} side="right">builds</IntroWord>{" "}
                <IntroWord i={4} side="left">AI</IntroWord>{" "}
                <IntroWord i={5} side="right">products</IntroWord>
              </span>
            </h1>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 2} className="intro-after hero-lede-wrap">
            <p className="hero-lede" data-hero-lede>
              I&apos;m Josh, blending design thinking with technical expertise to
              build AI products that feel effortless and perform flawlessly.
            </p>
          </BlurFade>
          <p className="sr-only">PSC&apos;26 Philippine Startup Challenge XI winner.</p>
        </div>
      </HeroScene>

      {/* Work */}
      <section id="projects" className="work-section">
        {/* Plain wrapper, not BlurFade: a filtered ancestor would fight the case-open scale of .site-frame. */}
        <div className="intro-after">
          <WorkSection />
        </div>
      </section>

      {/* Experience */}
      <section id="timeline">
        <BlurFade delay={BLUR_FADE_DELAY * 4} inView className="intro-after">
          <ExperienceSection />
        </BlurFade>
      </section>

      {/* Small talk */}
      <section id="small-talk">
        <BlurFade delay={BLUR_FADE_DELAY * 4} inView className="intro-after">
          <SmallTalkSection />
        </BlurFade>
      </section>
    </div>
  );
}
