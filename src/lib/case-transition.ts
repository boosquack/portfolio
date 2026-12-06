/**
 * Open and close choreography for case studies, modeled on andreas.vision.
 *
 * Open (about 1.1s): the home page shrinks to 80% as a card, the case study
 * slides up from the bottom at that same size, then grows to fill the screen.
 * Close plays the same moves in reverse.
 *
 * The home page is the live DOM, not a snapshot. It is scaled around the middle
 * of what is on screen and clipped to the viewport so it behaves like a card,
 * while page scrolling is locked. Everything is the Web Animations API, so
 * nothing here touches React state or scroll listeners.
 */

const SCALE = 0.8;
const OPEN_EASE = "cubic-bezier(.6,0,.2,1)";

const html = () => document.documentElement;
const frame = () => document.querySelector<HTMLElement>(".site-frame");
const backdrop = () => document.querySelector<HTMLElement>(".case-backdrop");

let savedY = 0;

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Desktop only: the home card scale needs room, and phones get a plain slide. */
export const canScaleHome = () => matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches;

/** Freeze the home page where it is and lock page scroll. */
export function lockHome(scale: boolean) {
  const f = frame();
  savedY = window.scrollY;
  html().dataset.case = "opening";
  if (!f) return;
  f.inert = true;
  if (scale) {
    const vh = window.innerHeight;
    const h = document.documentElement.scrollHeight;
    f.style.transformOrigin = `50% ${savedY + vh / 2}px`;
    f.style.clipPath = `inset(${savedY}px 0px ${Math.max(0, h - savedY - vh)}px 0px)`;
  }
}

/** Put everything back exactly as it was. Safe to call twice. */
export function unlockHome() {
  const f = frame();
  const b = backdrop();
  if (f) {
    f.style.transform = "";
    f.style.transformOrigin = "";
    f.style.clipPath = "";
    f.style.visibility = "";
    f.inert = false;
    f.getAnimations().forEach((a) => a.cancel());
  }
  if (b) {
    b.style.opacity = "";
    b.getAnimations().forEach((a) => a.cancel());
  }
  delete html().dataset.case;
  restoreScroll(savedY);
}

// Next resets scroll to the top when history goes back, and it may do so just after we unmount.
// Put the page back where it was now, and check again on the next frames.
function restoreScroll(y: number) {
  if (!y) return;
  const put = () => {
    if (Math.abs(window.scrollY - y) > 2) window.scrollTo({ top: y, behavior: "instant" });
  };
  put();
  requestAnimationFrame(() => {
    put();
    requestAnimationFrame(put);
  });
  window.setTimeout(put, 150);
}

const done = (anims: Animation[]) => Promise.all(anims.map((a) => a.finished.catch(() => undefined)));

export async function playOpen(sheet: HTMLElement, scale: boolean, signal: AbortSignal) {
  const f = frame();
  const b = backdrop();
  if (!scale || !f) {
    const a = sheet.animate(
      [{ transform: "translateY(100vh)" }, { transform: "translateY(0)" }],
      { duration: 520, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" },
    );
    signal.addEventListener("abort", () => a.cancel(), { once: true });
    await done([a]);
    if (signal.aborted) return;
    a.cancel();
    html().dataset.case = "open";
    return;
  }

  const anims = [
    f.animate([{ transform: "scale(1)" }, { transform: `scale(${SCALE})` }], {
      duration: 400,
      delay: 60,
      easing: OPEN_EASE,
      fill: "both",
    }),
    sheet.animate(
      [
        { transform: `translateY(100vh) scale(${SCALE})`, offset: 0, easing: "cubic-bezier(.16,1,.3,1)" },
        { transform: `translateY(0) scale(${SCALE})`, offset: 0.64, easing: "cubic-bezier(.45,0,.2,1)" },
        { transform: "translateY(0) scale(1)", offset: 1 },
      ],
      { duration: 980, delay: 150, fill: "both" },
    ),
  ];
  if (b) anims.push(b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 60, fill: "both" }));
  signal.addEventListener("abort", () => anims.forEach((a) => a.cancel()), { once: true });
  await done(anims);
  if (signal.aborted) return;

  // Commit the end state, then drop the animations. The sheet now covers the home page.
  f.style.transform = `scale(${SCALE})`;
  f.style.visibility = "hidden";
  if (b) b.style.opacity = "1";
  anims.forEach((a) => a.cancel());
  html().dataset.case = "open";
}

export async function playClose(sheet: HTMLElement, scale: boolean) {
  const f = frame();
  const b = backdrop();
  if (!scale || !f) {
    const a = sheet.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(100vh)" }],
      { duration: 400, easing: "cubic-bezier(.7,0,.84,0)", fill: "both" },
    );
    await done([a]);
    return;
  }

  f.style.visibility = "visible";
  const anims = [
    f.animate([{ transform: `scale(${SCALE})` }, { transform: "scale(1)" }], {
      duration: 360,
      delay: 470,
      easing: "cubic-bezier(.2,0,.2,1)",
      fill: "both",
    }),
    sheet.animate(
      [
        { transform: "translateY(0) scale(1)", offset: 0, easing: "cubic-bezier(.4,0,.2,1)" },
        { transform: `translateY(0) scale(${SCALE})`, offset: 0.34, easing: "cubic-bezier(.7,0,.84,0)" },
        { transform: `translateY(100vh) scale(${SCALE})`, offset: 1 },
      ],
      { duration: 830, fill: "both" },
    ),
  ];
  if (b) anims.push(b.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 360, delay: 470, fill: "both" }));
  await done(anims);
}
