/* eslint-disable @next/next/no-img-element */
import { Trophy } from "lucide-react";
import { Inter, Just_Me_Again_Down_Here } from "next/font/google";

/* Reference type: "Just Me Again Down Here" for the greeting, Inter (optical size axis, the Display cut at large sizes)
   for the chips and the award line. The headline keeps the site's own serif. Loaded only for the hero extras. */
const hand = Just_Me_Again_Down_Here({ subsets: ["latin"], weight: "400", display: "swap", preload: false });
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], display: "swap", preload: false });

const YELLOW = "#ecb22e";
const GREEN = "#2eb67d";
const BLUE = "#36c5f0";
const RED = "#e01e5a";
const INK = "#111212";

/* Everything below is a span (the headline is an h1), laid out with display in CSS. */

/** The greeting above the headline, with a hand drawn double underline. */
export function HeroHey() {
  return (
    <span className={`hero-hey intro-after ${hand.className}`} data-hero-fade>
      <span>hey folks!</span>
      <svg viewBox="0 0 74 14" aria-hidden="true" preserveAspectRatio="none">
        <path d="M2 3 C20 1 52 1.5 72 2.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M10 7.5 C26 6 50 6.5 64 7.2" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M18 12 C30 11 46 11.4 56 11.8" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/** Inline portrait inside the headline. */
export function HeroAvatar() {
  return <img className="hero-avatar" src="/josh-avatar.jpg" alt="" width={258} height={344} />;
}

/** Paper pinwheel that turns slowly (still under reduced motion). */
export function HeroPinwheel() {
  return (
    <svg className="hero-pinwheel" viewBox="0 0 40 40" aria-hidden="true">
      {[0, 90, 180, 270].map((deg) => (
        <path key={deg} transform={`rotate(${deg} 20 20)`} d="M20 20 V3 Q20 2 21 2 H37 Q38 2 38 3 V8 Q38 20 20 20 Z" fill={YELLOW} />
      ))}
    </svg>
  );
}

const EYE_PATH =
  "M365.914 394.012C516.48 394.012 647.127 297.818 712.173 239.865C738.38 216.516 738.38 177.497 712.173 154.147C647.127 96.1942 516.48 0 365.914 0C215.348 0 84.702 96.1942 19.6557 154.147C-6.55192 177.497 -6.55188 216.516 19.6557 239.865C84.702 297.818 215.348 394.012 365.914 394.012ZM365.914 334.452C441.965 334.452 503.615 272.916 503.615 197.005C503.615 121.096 441.965 59.5597 365.914 59.5597C289.865 59.5597 228.215 121.096 228.215 197.005C228.215 272.916 289.865 334.452 365.914 334.452Z";

/* Tiles move like the reference: the squares and the eye's star turn once every 3s, the burst turns the other
   way, and the four dots pulse in and out, 0.1s apart. Animations are in globals.css (HERO TEXT SETUP). */
function Tile({ kind }: { kind: "squares" | "burst" | "dots" | "eye" }) {
  switch (kind) {
    case "squares":
      return (
        <svg className="hero-tile" viewBox="0 0 40 40" aria-hidden="true">
          <rect x="1" y="1" width="38" height="38" fill={YELLOW} stroke="#4a3515" strokeWidth="1.4" strokeDasharray="3 2" />
          <g className="hero-spin" fill={INK}>
            <rect x="7" y="7" width="12" height="12" />
            <rect x="21" y="7" width="12" height="12" />
            <rect x="7" y="21" width="12" height="12" />
            <rect x="21" y="21" width="12" height="12" />
          </g>
        </svg>
      );
    case "burst": {
      const pts = Array.from({ length: 24 }, (_, i) => {
        const a = (i * Math.PI) / 12;
        const r = i % 2 === 0 ? 27 : 14;
        return `${(20 + r * Math.cos(a)).toFixed(2)},${(20 + r * Math.sin(a)).toFixed(2)}`;
      }).join(" ");
      return (
        <svg className="hero-tile" viewBox="0 0 40 40" aria-hidden="true">
          <rect width="40" height="40" fill={INK} />
          <polygon className="hero-spin" data-reverse points={pts} fill={GREEN} />
          <circle cx="20" cy="20" r="8.8" fill={RED} />
        </svg>
      );
    }
    case "dots":
      return (
        <svg className="hero-tile" viewBox="0 0 40 40" aria-hidden="true">
          <rect width="40" height="40" fill={BLUE} />
          {[
            [14.8, 14.8],
            [25.2, 14.8],
            [14.8, 25.2],
            [25.2, 25.2],
          ].map(([cx, cy], i) => (
            <circle key={i} className="hero-pulse" style={{ animationDelay: `${i * 0.1}s` }} cx={cx} cy={cy} r="5.1" fill={INK} />
          ))}
          <circle cx="6.4" cy="6.4" r="4.4" fill={RED} />
          <circle cx="32.5" cy="8.1" r="1.25" fill={RED} />
          <circle cx="7.5" cy="34.3" r="1.25" fill={RED} />
          <circle cx="34" cy="33.6" r="3.4" fill={RED} />
        </svg>
      );
    case "eye":
      return (
        <svg className="hero-tile" viewBox="0 0 40 40" aria-hidden="true">
          <rect width="40" height="40" fill={RED} />
          <svg x="0" y="9.2" width="40" height="21.6" viewBox="0 0 732 395">
            <path fillRule="evenodd" clipRule="evenodd" d={EYE_PATH} fill="#fff" />
          </svg>
          <path
            className="hero-spin"
            d="M20 10.8 Q20.9 19.1 29.2 20 Q20.9 20.9 20 29.2 Q19.1 20.9 10.8 20 Q19.1 19.1 20 10.8 Z"
            fill={YELLOW}
          />
        </svg>
      );
  }
}

type Item = { label: string; tone: "yellow" | "green" | "blue" | "red" } | { tile: "squares" | "burst" | "dots" | "eye" };

const ROWS: Item[][] = [
  [
    { label: "Product Engineering", tone: "yellow" },
    { tile: "squares" },
    { label: "Prototyping", tone: "green" },
    { tile: "burst" },
  ],
  [
    { label: "Design Systems", tone: "blue" },
    { tile: "dots" },
    { label: "Apps", tone: "red" },
    { tile: "eye" },
  ],
];

/** Two rows of colour chips and pattern tiles under the headline. */
export function HeroChips() {
  return (
    <span className={`hero-chips intro-after ${inter.className}`} data-hero-fade>
      {ROWS.map((row, r) => (
        <span key={r} className="hero-chip-row">
          {row.map((item, i) =>
            "label" in item ? (
              <span key={i} className="hero-chip" data-tone={item.tone}>
                {item.label}
              </span>
            ) : (
              <Tile key={i} kind={item.tile} />
            ),
          )}
        </span>
      ))}
    </span>
  );
}

/** Award line at the foot of the hero. */
export function HeroAward() {
  return (
    <span className={`hero-award intro-after ${inter.className}`} data-hero-fade>
      <Trophy aria-hidden="true" strokeWidth={1.75} />
      <span>
        <u>PSC&apos;26</u> Philippine Startup Challenge XI <u>winner</u>.
      </span>
    </span>
  );
}
