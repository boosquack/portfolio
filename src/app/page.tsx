import BlurFade from "@/components/magicui/blur-fade";
import HeroSky from "@/components/hero-sky";
import PixelGrass from "@/components/pixel-grass";
import IntroWord from "@/components/intro/intro-word";
import { HeroAward, HeroAvatar, HeroChips, HeroHey, HeroPinwheel } from "@/components/hero-bits";
import WorkBays from "@/components/section/work-bays";

const BLUR_FADE_DELAY = 0.02;

// The first headline is the page's headline; the scroll swap only changes what is shown.
const HERO_LABEL = "Josh, a designer who became a builder somewhere along the way";

// Home: sky hero, then the work list beside a sidebar, then the footer.
export default function Page() {
  return (
    <div>
      {/* Hero: one screen, then straight into the work. */}
      <div className="hero-runway">
      <section id="hero" className="hero-sky-section">
        <HeroSky />
        <PixelGrass className="hero-grass" kids shade={0.4} crest={0.28} flowerScale={0.7} waitForIntro />
        <div className="hero-copy" data-sky-clear>
          <BlurFade delay={BLUR_FADE_DELAY}>
            <h1 className="hero-display intro-headline" aria-label={HERO_LABEL} data-hero-title>
              <span className="hero-before" aria-hidden="true">
                <HeroHey />
                <span className="hero-line">
                  <IntroWord i={0} side="left">I&apos;m</IntroWord>{" "}
                  <IntroWord i={1} side="right">Josh</IntroWord>{" "}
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
                  <IntroWord i={9} side="right">somewhere</IntroWord>{" "}
                  <IntroWord i={10} side="left">
                    <HeroPinwheel />
                  </IntroWord>{" "}
                  <IntroWord i={11} side="right">along</IntroWord>{" "}
                  <IntroWord i={12} side="left">the</IntroWord>{" "}
                  <IntroWord i={13} side="right">way.</IntroWord>
                </span>
                <HeroChips />
                <HeroAward />
              </span>
            </h1>
          </BlurFade>
          <p className="sr-only">PSC&apos;26 Philippine Startup Challenge XI winner.</p>
        </div>
      </section>
      </div>

      {/* Work. About and Playground are their own pages. Plain wrappers, not BlurFade: a filtered ancestor would
          fight the case-open scale of .site-frame. */}
      <section id="projects" className="work-section">
        <div className="intro-after">
          <WorkBays />
        </div>
      </section>
    </div>
  );
}
